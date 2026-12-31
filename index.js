/**
 * Host half of the reimbursement organizer.
 *
 * The browser panel uses this local API for three things:
 *   1. Archive each reimbursement entry (text, amount, month and files).
 *   2. Keep a draft until the user submits it.
 *   3. Remember when the previous retrieval happened so the next retrieval
 *      shows exactly what was added after it.
 *
 * Everything stays in a user-owned directory. No data leaves this machine.
 */
import { randomUUID } from 'node:crypto'
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { extname, join, resolve } from 'node:path'

const ROUTE = '/reimbursement-organizer'
const STATE_FILE = 'state.json'
const STATE_VERSION = 1
const MAX_JSON_BYTES = 1024 * 1024
const MAX_UPLOAD_BYTES = 40 * 1024 * 1024
const MAX_FILES_PER_KIND = 40
const MAX_TEXT_LENGTH = 8000
const HISTORY_LIMIT = 200

const MIME_TYPES = new Map([
  ['.pdf', 'application/pdf'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.webp', 'image/webp'],
  ['.bmp', 'image/bmp'],
  ['.heic', 'image/heic'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.csv', 'text/csv; charset=utf-8'],
  ['.ofd', 'application/ofd'],
  ['.xml', 'application/xml'],
  ['.zip', 'application/zip'],
  ['.doc', 'application/msword'],
  ['.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['.xls', 'application/vnd.ms-excel'],
  ['.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
])

const INLINE_MIMES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/bmp',
  'text/plain; charset=utf-8',
  'text/csv; charset=utf-8',
])

const MONTH_RE = /^(?:19|20)\d{2}-(?:0[1-9]|1[0-2])$/

class HttpError extends Error {
  constructor(status, code, message) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.code = code
  }
}

function fail(status, code, message) {
  return new HttpError(status, code, message)
}

function pad2(value) {
  return String(value).padStart(2, '0')
}

function currentMonth(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`
}

function validMonth(value) {
  return typeof value === 'string' && MONTH_RE.test(value) ? value : null
}

function expandHome(value) {
  if (value === '~') return homedir()
  if (value.startsWith('~/') || value.startsWith('~\\')) return join(homedir(), value.slice(2))
  return value
}

function resolveDataDir(configured) {
  const raw = typeof configured === 'string' && configured.trim()
    ? configured.trim()
    : join(process.env.DSH_PROFILE_DIR || process.cwd(), 'reimbursement-data')
  return resolve(expandHome(raw))
}

function safeExtension(name) {
  const ext = extname(name).toLowerCase()
  return /^\.[a-z0-9]{1,15}$/.test(ext) ? ext : ''
}

function sanitizeFileName(value) {
  let name = String(value === undefined || value === null ? '' : value)
    .replace(/\\/g, '/')
    .split('/')
    .pop()
    .replace(/[\u0000-\u001f\u007f<>:"|?*]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
  if (!name || name === '.' || name === '..') name = 'file'
  if (name.length > 180) {
    const ext = safeExtension(name)
    name = name.slice(0, Math.max(1, 180 - ext.length)) + ext
  }
  return name
}

function mimeOf(name) {
  return MIME_TYPES.get(safeExtension(name)) || 'application/octet-stream'
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function emptyDraft(month = currentMonth()) {
  return {
    text: '',
    amountText: '',
    month,
    invoiceIds: [],
    paymentIds: [],
    updatedAt: null,
  }
}

function emptyState() {
  return {
    version: STATE_VERSION,
    entries: [],
    files: {},
    draft: emptyDraft(),
    retrieval: {
      lastMarkedAt: null,
      history: [],
    },
  }
}

function normalizeState(raw) {
  const state = isPlainObject(raw) ? raw : {}
  state.version = STATE_VERSION
  if (!Array.isArray(state.entries)) state.entries = []
  if (!isPlainObject(state.files)) state.files = {}
  if (!isPlainObject(state.draft)) state.draft = emptyDraft()
  if (!Array.isArray(state.draft.invoiceIds)) state.draft.invoiceIds = []
  if (!Array.isArray(state.draft.paymentIds)) state.draft.paymentIds = []
  if (typeof state.draft.text !== 'string') state.draft.text = ''
  if (typeof state.draft.amountText !== 'string') state.draft.amountText = ''
  if (!validMonth(state.draft.month)) state.draft.month = currentMonth()
  if (!isPlainObject(state.retrieval)) state.retrieval = { lastMarkedAt: null, history: [] }
  if (!Array.isArray(state.retrieval.history)) state.retrieval.history = []
  if (state.retrieval.lastMarkedAt !== null && typeof state.retrieval.lastMarkedAt !== 'string') {
    state.retrieval.lastMarkedAt = null
  }
  if (state.retrieval.lastMarkedAt && Number.isNaN(Date.parse(state.retrieval.lastMarkedAt))) {
    state.retrieval.lastMarkedAt = null
  }
  for (const entry of state.entries) {
    if (!isPlainObject(entry)) continue
    if (!Array.isArray(entry.invoiceIds)) entry.invoiceIds = []
    if (!Array.isArray(entry.paymentIds)) entry.paymentIds = []
    if (entry.status !== 'undone') entry.status = 'active'
  }
  state.entries = state.entries.filter((entry) => isPlainObject(entry) && typeof entry.id === 'string')
  return state
}

function readBody(req, limit, tooLargeCode) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = []
    let size = 0
    let oversized = false
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        oversized = true
        chunks.length = 0
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (oversized) {
        rejectBody(fail(413, tooLargeCode, '文件或请求内容超过了大小限制'))
      } else {
        resolveBody(Buffer.concat(chunks))
      }
    })
    req.on('aborted', () => rejectBody(fail(400, 'request-aborted', '请求已中断')))
    req.on('error', (error) => rejectBody(error))
  })
}

async function readJson(req) {
  const body = await readBody(req, MAX_JSON_BYTES, 'request-too-large')
  if (!body.length) return {}
  try {
    return JSON.parse(body.toString('utf8'))
  } catch {
    throw fail(400, 'invalid-json', '请求不是有效的 JSON')
  }
}

function replyJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(body)
}

function parseAmountToCents(value) {
  const raw = String(value === undefined || value === null ? '' : value)
    .trim()
    .replace(/[¥￥,\s]/g, '')
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(raw)) {
    throw fail(400, 'invalid-amount', '金额格式不正确，请输入最多两位小数的正数')
  }
  const [whole, fraction = ''] = raw.split('.')
  const cents = Number(whole) * 100 + Number((fraction + '00').slice(0, 2))
  if (!Number.isSafeInteger(cents) || cents <= 0) {
    throw fail(400, 'invalid-amount', '金额必须大于 0')
  }
  return cents
}

class Store {
  constructor(dataDir) {
    this.dataDir = dataDir
    this.filesDir = join(dataDir, 'files')
    this.statePath = join(dataDir, STATE_FILE)
    mkdirSync(this.filesDir, { recursive: true })
    this.state = this.load()
  }

  load() {
    if (!existsSync(this.statePath)) {
      const state = emptyState()
      this.writeState(state)
      return state
    }
    const raw = readFileSync(this.statePath, 'utf8')
    return normalizeState(JSON.parse(raw))
  }

  writeState(state) {
    const tmp = `${this.statePath}.${process.pid}.${Date.now()}.tmp`
    writeFileSync(tmp, JSON.stringify(state, null, 2), 'utf8')
    try {
      renameSync(tmp, this.statePath)
    } catch (error) {
      // Windows can refuse a rename while another reader briefly holds the file.
      // Keep the backup until the replacement succeeds, then remove the temp file.
      try {
        writeFileSync(this.statePath, JSON.stringify(state, null, 2), 'utf8')
        unlinkSync(tmp)
      } catch {
        throw error
      }
    }
  }

  persist() {
    this.writeState(this.state)
  }

  fileView(record) {
    if (!record) return null
    return {
      id: record.id,
      name: record.name,
      size: record.size,
      mime: record.mime,
      kind: record.kind,
      uploadedAt: record.uploadedAt,
    }
  }

  filesFor(ids) {
    return ids.map((id) => this.fileView(this.state.files[id])).filter(Boolean)
  }

  draftView() {
    const draft = this.state.draft
    return {
      text: draft.text,
      amountText: draft.amountText,
      month: draft.month,
      invoices: this.filesFor(draft.invoiceIds),
      payments: this.filesFor(draft.paymentIds),
      updatedAt: draft.updatedAt || null,
    }
  }

  entryView(entry) {
    return {
      id: entry.id,
      text: entry.text || '',
      amountCents: entry.amountCents,
      month: entry.month,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt || entry.createdAt,
      status: entry.status === 'undone' ? 'undone' : 'active',
      undoneAt: entry.undoneAt || null,
      restoredAt: entry.restoredAt || null,
      invoices: this.filesFor(entry.invoiceIds || []),
      payments: this.filesFor(entry.paymentIds || []),
    }
  }

  stateView() {
    return {
      dataDir: this.dataDir,
      currentMonth: currentMonth(),
      serverNow: new Date().toISOString(),
      entries: this.state.entries.map((entry) => this.entryView(entry)),
      draft: this.draftView(),
      retrieval: {
        lastMarkedAt: this.state.retrieval.lastMarkedAt,
        history: this.state.retrieval.history.slice(-20),
      },
    }
  }

  cleanFileIds(value, kind) {
    if (value === undefined || value === null) return []
    if (!Array.isArray(value)) throw fail(400, 'invalid-file', '文件列表格式不正确')
    if (value.length > MAX_FILES_PER_KIND) {
      throw fail(400, 'too-many-files', `每类附件最多 ${MAX_FILES_PER_KIND} 个`)
    }
    const ids = []
    for (const item of value) {
      const id = String(item)
      const record = this.state.files[id]
      if (!record || record.kind !== kind) {
        throw fail(400, 'invalid-file', '文件不存在或与上传位置不匹配')
      }
      if (!ids.includes(id)) ids.push(id)
    }
    return ids
  }

  findEntry(id) {
    const entry = this.state.entries.find((item) => item.id === id)
    if (!entry) throw fail(404, 'not-found', '没有找到这条报销记录')
    return entry
  }

  validateEntryInput(input) {
    const text = String(input && input.text !== undefined ? input.text : '').trim()
    if (!text) throw fail(400, 'invalid-input', '请填写报销内容文字')
    if (text.length > MAX_TEXT_LENGTH) {
      throw fail(400, 'invalid-input', `报销内容不能超过 ${MAX_TEXT_LENGTH} 个字`)
    }
    const amountCents = parseAmountToCents(input && input.amount)
    const month = validMonth(input && input.month)
    if (!month) throw fail(400, 'invalid-month', '报销月份格式不正确')
    const invoiceIds = this.cleanFileIds(input && input.invoiceIds, 'invoice')
    const paymentIds = this.cleanFileIds(input && input.paymentIds, 'payment')
    return { text, amountCents, month, invoiceIds, paymentIds }
  }

  createEntry(input) {
    const { text, amountCents, month, invoiceIds, paymentIds } = this.validateEntryInput(input)
    const now = new Date().toISOString()
    const entry = {
      id: `r_${Date.now().toString(36)}_${randomUUID().slice(0, 8)}`,
      text,
      amountCents,
      month,
      createdAt: now,
      updatedAt: now,
      status: 'active',
      undoneAt: null,
      restoredAt: null,
      invoiceIds,
      paymentIds,
    }
    this.state.entries.push(entry)
    this.state.draft = {
      ...emptyDraft(month),
      updatedAt: now,
    }
    this.persist()
    return entry
  }

  updateEntry(id, input) {
    const entry = this.findEntry(id)
    const { text, amountCents, month, invoiceIds, paymentIds } = this.validateEntryInput(input)
    const sameIds = (left, right) =>
      left.length === right.length && left.every((value, index) => value === right[index])
    if (
      entry.text === text &&
      entry.amountCents === amountCents &&
      entry.month === month &&
      sameIds(entry.invoiceIds, invoiceIds) &&
      sameIds(entry.paymentIds, paymentIds)
    ) {
      return entry
    }
    entry.text = text
    entry.amountCents = amountCents
    entry.month = month
    entry.invoiceIds = invoiceIds
    entry.paymentIds = paymentIds
    entry.updatedAt = new Date().toISOString()
    this.persist()
    return entry
  }

  activeEntriesBetween(since, asOf) {
    const sinceTime = since ? Date.parse(since) : -Infinity
    const asOfTime = Date.parse(asOf)
    return this.state.entries.filter((entry) => {
      if (entry.status !== 'active') return false
      const changed = Date.parse(entry.updatedAt || entry.createdAt)
      return changed > sinceTime && changed <= asOfTime
    })
  }

  retrievalView() {
    const since = this.state.retrieval.lastMarkedAt
    const asOf = new Date().toISOString()
    const records = this.activeEntriesBetween(since, asOf)
    return {
      since,
      asOf,
      entries: records.map((entry) => this.entryView(entry)),
      totalCents: records.reduce((sum, entry) => sum + (entry.amountCents || 0), 0),
    }
  }

  markRetrieved(asOfInput) {
    const lastMarkedAt = this.state.retrieval.lastMarkedAt
    let asOfDate
    if (typeof asOfInput === 'string' && asOfInput.trim()) {
      asOfDate = new Date(asOfInput)
      if (Number.isNaN(asOfDate.getTime())) throw fail(400, 'invalid-input', '调取时间格式不正确')
    } else {
      asOfDate = new Date()
    }
    if (asOfDate.getTime() > Date.now()) asOfDate = new Date()
    const asOf = asOfDate.toISOString()
    if (lastMarkedAt && Date.parse(asOf) <= Date.parse(lastMarkedAt)) {
      return { state: this.stateView(), alreadyMarked: true }
    }
    const records = this.activeEntriesBetween(lastMarkedAt, asOf)
    this.state.retrieval.lastMarkedAt = asOf
    this.state.retrieval.history.push({
      id: randomUUID(),
      since: lastMarkedAt,
      asOf,
      markedAt: new Date().toISOString(),
      count: records.length,
      totalCents: records.reduce((sum, entry) => sum + (entry.amountCents || 0), 0),
    })
    if (this.state.retrieval.history.length > HISTORY_LIMIT) {
      this.state.retrieval.history.splice(0, this.state.retrieval.history.length - HISTORY_LIMIT)
    }
    this.persist()
    return { state: this.stateView(), alreadyMarked: false }
  }

  isFileReferenced(id) {
    const draft = this.state.draft
    if (draft.invoiceIds.includes(id) || draft.paymentIds.includes(id)) return true
    return this.state.entries.some((entry) =>
      entry.invoiceIds.includes(id) || entry.paymentIds.includes(id))
  }
}

function methodNotAllowed(res, allowed) {
  res.setHeader('allow', allowed.join(', '))
  throw fail(405, 'method-not-allowed', '不支持这个请求方法')
}

async function handleUpload(req, res, url, store) {
  const kind = url.searchParams.get('kind')
  if (kind !== 'invoice' && kind !== 'payment') {
    throw fail(400, 'invalid-file', '附件类型不正确')
  }
  const declared = Number(req.headers['content-length'] || 0)
  if (Number.isFinite(declared) && declared > MAX_UPLOAD_BYTES) {
    throw fail(413, 'file-too-large', '单个文件不能超过 40 MB')
  }
  const body = await readBody(req, MAX_UPLOAD_BYTES, 'file-too-large')
  if (!body.length) throw fail(400, 'file-empty', '不能上传空文件')
  const name = sanitizeFileName(url.searchParams.get('name') || 'file')
  const ext = safeExtension(name)
  const id = randomUUID()
  const storedName = `${id}${ext}`
  const mime = mimeOf(name)
  const record = {
    id,
    name,
    storedName,
    size: body.length,
    mime,
    kind,
    uploadedAt: new Date().toISOString(),
  }
  await writeFile(join(store.filesDir, storedName), body)
  store.state.files[id] = record
  store.persist()
  replyJson(res, 200, { ok: true, file: store.fileView(record) })
}

function contentDisposition(disposition, record) {
  const ascii = `file-${record.id}${safeExtension(record.name)}`
  const encoded = encodeURIComponent(record.name)
  return `${disposition}; filename="${ascii}"; filename*=UTF-8''${encoded}`
}

function serveFile(req, res, url, store) {
  const match = url.pathname.match(new RegExp(`^${ROUTE}/files/([^/]+)$`))
  if (!match) throw fail(404, 'not-found', '没有找到附件')
  const id = decodeURIComponent(match[1])
  const record = store.state.files[id]
  if (!record) throw fail(404, 'not-found', '没有找到附件')
  const fullPath = join(store.filesDir, record.storedName)
  if (!existsSync(fullPath)) throw fail(404, 'not-found', '附件文件已不存在')
  const stat = statSync(fullPath)
  const download = url.searchParams.get('download') === '1'
  const inline = !download && INLINE_MIMES.has(record.mime)
  const headers = {
    'content-type': record.mime,
    'content-length': stat.size,
    'content-disposition': contentDisposition(inline ? 'inline' : 'attachment', record),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  }
  if (req.method === 'HEAD') {
    res.writeHead(200, headers)
    res.end()
    return
  }
  res.writeHead(200, headers)
  const stream = createReadStream(fullPath)
  stream.on('error', (error) => {
    console.error('[reimbursement-organizer] file stream failed:', error)
    res.destroy()
  })
  res.on('close', () => stream.destroy())
  stream.pipe(res)
}

async function handleRequest(req, res, store) {
  const url = new URL(req.url || '/', 'http://127.0.0.1')
  const path = url.pathname
  const method = req.method || 'GET'

  if (path === `${ROUTE}/state`) {
    if (method !== 'GET') methodNotAllowed(res, ['GET'])
    replyJson(res, 200, {
      ok: true,
      state: store.stateView(),
      serverNow: new Date().toISOString(),
    })
    return
  }

  if (path === `${ROUTE}/draft`) {
    if (method !== 'POST') methodNotAllowed(res, ['POST'])
    const input = await readJson(req)
    const text = String(input && input.text !== undefined ? input.text : '').slice(0, MAX_TEXT_LENGTH)
    const amountText = String(input && input.amountText !== undefined ? input.amountText : '').slice(0, 60)
    const month = validMonth(input && input.month) || currentMonth()
    const invoiceIds = store.cleanFileIds(input && input.invoiceIds, 'invoice')
    const paymentIds = store.cleanFileIds(input && input.paymentIds, 'payment')
    store.state.draft = {
      text,
      amountText,
      month,
      invoiceIds,
      paymentIds,
      updatedAt: new Date().toISOString(),
    }
    store.persist()
    replyJson(res, 200, { ok: true, updatedAt: store.state.draft.updatedAt })
    return
  }

  if (path === `${ROUTE}/entries`) {
    if (method !== 'POST') methodNotAllowed(res, ['POST'])
    const input = await readJson(req)
    const entry = store.createEntry(input)
    replyJson(res, 200, {
      ok: true,
      entry: store.entryView(entry),
      state: store.stateView(),
    })
    return
  }

  const updateMatch = path.match(new RegExp(`^${ROUTE}/entries/([^/]+)/update$`))
  if (updateMatch) {
    if (method !== 'POST') methodNotAllowed(res, ['POST'])
    const id = decodeURIComponent(updateMatch[1])
    const input = await readJson(req)
    const entry = store.updateEntry(id, input)
    replyJson(res, 200, {
      ok: true,
      entry: store.entryView(entry),
      state: store.stateView(),
    })
    return
  }

  const actionMatch = path.match(new RegExp(`^${ROUTE}/entries/([^/]+)/(undo|restore)$`))
  if (actionMatch) {
    if (method !== 'POST') methodNotAllowed(res, ['POST'])
    const id = decodeURIComponent(actionMatch[1])
    const action = actionMatch[2]
    const entry = store.findEntry(id)
    const now = new Date().toISOString()
    if (action === 'undo') {
      if (entry.status !== 'undone') {
        entry.status = 'undone'
        entry.undoneAt = now
        entry.updatedAt = now
        store.persist()
      }
    } else if (entry.status === 'undone') {
      entry.status = 'active'
      entry.restoredAt = now
      entry.updatedAt = now
      store.persist()
    }
    replyJson(res, 200, { ok: true, state: store.stateView() })
    return
  }

  if (path === `${ROUTE}/retrieval`) {
    if (method !== 'GET') methodNotAllowed(res, ['GET'])
    replyJson(res, 200, { ok: true, ...store.retrievalView() })
    return
  }

  if (path === `${ROUTE}/retrieval/mark`) {
    if (method !== 'POST') methodNotAllowed(res, ['POST'])
    const input = await readJson(req)
    const result = store.markRetrieved(input && input.asOf)
    replyJson(res, 200, { ok: true, ...result })
    return
  }

  if (path === `${ROUTE}/files`) {
    if (method === 'POST') {
      await handleUpload(req, res, url, store)
      return
    }
    methodNotAllowed(res, ['POST'])
  }

  const fileMatch = path.match(new RegExp(`^${ROUTE}/files/([^/]+)$`))
  if (fileMatch) {
    if (method === 'GET' || method === 'HEAD') {
      serveFile(req, res, url, store)
      return
    }
    if (method === 'DELETE') {
      const id = decodeURIComponent(fileMatch[1])
      const record = store.state.files[id]
      if (!record) throw fail(404, 'not-found', '没有找到附件')
      if (store.isFileReferenced(id)) {
        throw fail(409, 'file-in-use', '这个附件已被草稿或报销记录引用，不能删除')
      }
      const fullPath = join(store.filesDir, record.storedName)
      delete store.state.files[id]
      if (existsSync(fullPath)) unlinkSync(fullPath)
      store.persist()
      replyJson(res, 200, { ok: true })
      return
    }
    methodNotAllowed(res, ['GET', 'HEAD', 'DELETE'])
  }

  throw fail(404, 'not-found', '没有找到这个接口')
}

export const inject = ['webServer']

export function apply(ctx, config) {
  const dataDir = resolveDataDir(config && config.dataDir)
  const store = new Store(dataDir)

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: ROUTE,
    async handler(req, res) {
      try {
        await handleRequest(req, res, store)
      } catch (error) {
        if (res.headersSent) {
          res.destroy()
          return
        }
        if (error instanceof HttpError) {
          replyJson(res, error.status, { ok: false, code: error.code, error: error.message })
          return
        }
        console.error('[reimbursement-organizer] request failed:', error)
        replyJson(res, 500, {
          ok: false,
          code: 'internal',
          error: '保存报销数据时出现了内部错误',
        })
      }
    },
  }), 'reimbursement-organizer: local archive API')
}
