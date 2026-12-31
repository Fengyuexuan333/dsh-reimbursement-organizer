window.__ModuleLoader__.load({
  id: '@local/reimbursement-organizer',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useMemo, useRef, useCallback } = React;

    const BASE = '/reimbursement-organizer';
    const NS = 'reimbursementOrganizer';
    const MAX_UPLOAD_BYTES = 40 * 1024 * 1024;
    const MAX_FILES_PER_KIND = 40;
    const TAB_IDS = ['archive', 'retrieve', 'undone'];

    const ZH = {
      navLabel: '报销整理',
      title: '报销整理',
      subtitle: '按月归档 · 按次调取 · 草稿自动保存',
      headerRetrieve: '调取自上次',
      retrieving: '正在调取…',
      tabArchive: '归档录入',
      tabRetrieve: '按次调取',
      tabUndone: '已撤销',
      loading: '正在读取报销数据…',
      loadFailed: '读取报销数据失败',
      retry: '重试',
      dismiss: '关闭',
      working: '处理中…',
      newSinceLast: '上次调取后新增或修改 {count} 条',
      newSinceLastNone: '上次调取后没有新增或修改',
      pendingFirstRetrieve: '尚未调取，{count} 条等待调取',
      pendingFirstRetrieveNone: '尚未调取',
      formTitle: '新增一条报销',
      formHint: '填写后保存为一条记录。草稿会自动保留，保存成功后才清空。',
      textLabel: '报销内容文字',
      textPlaceholder: '例如：12 月客户拜访高铁票，北京—上海往返。',
      amountLabel: '金额（元）',
      amountPlaceholder: '0.00',
      monthFieldLabel: '归属月份',
      invoicesLabel: '发票文件',
      paymentsLabel: '原始支付记录',
      invoicesHint: 'PDF、图片或其他票据文件；点击选择，或把多个文件直接拖到这里。单个最大 40 MB，每类最多 40 个。',
      paymentsHint: '付款截图、银行/微信/支付宝流水等；点击选择，或把多个文件直接拖到这里。单个最大 40 MB，每类最多 40 个。',
      dropRelease: '松开即可上传（支持多个文件）',
      chooseInvoices: '选择发票文件',
      choosePayments: '选择支付记录',
      uploadingCount: '正在上传 {count} 个文件…',
      saveEntry: '保存为一条记录',
      savingEntry: '正在保存…',
      draftSaving: '草稿保存中…',
      draftSavedAt: '草稿已自动保存 {time}',
      draftRestored: '已恢复上次未提交的草稿。',
      formErrorEmptyText: '请填写报销内容文字。',
      formErrorAmount: '请输入大于 0、最多两位小数的金额。',
      formErrorMonth: '请选择报销月份。',
      formErrorUploading: '文件还在上传，请稍候再保存。',
      viewMonth: '查看月份',
      monthOption: '{month}（{count} 条）',
      monthOptionCurrent: '{month}（{count} 条，本月）',
      monthSummary: '{month} · {count} 条',
      monthTotal: '合计 {amount}',
      monthlyTitle: '月度归档',
      copyMonth: '复制本月全部',
      emptyMonth: '这个月还没有报销记录',
      emptyMonthHint: '填写上方表单，保存后会在这里单独成框。',
      noInvoices: '未上传发票',
      noPayments: '未上传支付记录',
      copyThis: '复制本框',
      editEntry: '编辑/补传',
      editTitle: '编辑这条记录',
      editHint: '修改文字、金额、月份，补充或移除附件；附件可点击选择或直接拖入多个文件。点「保存修改」后才会写入记录，离开面板会放弃未保存修改。',
      saveChanges: '保存修改',
      cancelEdit: '取消',
      finishEditFirst: '请先保存或取消当前修改。',
      entryUpdated: '修改已保存。',
      modifiedAt: '修改于 {time}',
      undoEntry: '撤销本条',
      restoreEntry: '恢复这条',
      recordedAt: '录入于 {time}',
      undoneAt: '撤销于 {time}',
      entryMonthLabel: '归属月份：{month}',
      entrySaved: '已保存为一条记录。',
      undoDone: '已撤销这条记录，可在「已撤销」中恢复。',
      restoreDone: '已恢复这条记录。',
      undoAction: '恢复',
      viewEntry: '查看',
      missingAttachmentsHint: '保存后卡片会标注缺失项；补传可点卡片上的「编辑/补传」。',
      missingAttachmentsHintEdit: '保存后卡片会标注缺失项。',
      removeFileConfirm: '确定移除附件「{name}」？保存修改后生效。',
      cancelRemove: '取消移除',
      copied: '已复制到剪贴板。',
      copyFailed: '复制失败，请手动选择文字复制。',
      retrieveTitle: '按次调取',
      retrieveHint: '这里只显示上一次标记调取之后新增或修改的有效记录。查看不会推进调取时间，点击「标记本次已调取」后才推进。',
      retrieveButton: '调取自上次',
      retrieveAgain: '重新调取',
      retrieveSince: '上次调取',
      retrieveSinceNever: '尚未调取',
      retrieveAsOf: '本次调取',
      retrieveCount: '共 {count} 条',
      retrieveTotalLabel: '合计金额',
      markRetrieved: '标记本次已调取',
      marking: '正在标记…',
      marked: '本次调取已标记',
      markedDetail: '已写入调取记录，下次将从本次调取时间继续。',
      markHint: '标记后，这批记录不会再次出现在下次调取中；如果之后修改了其中某条，它会再次进入调取。',
      markSaved: '已标记本次调取。',
      markNoop: '这批记录已经标记过了。',
      copyRetrieve: '复制本次全部',
      retrieveNotLoaded: '还没有加载调取结果',
      retrieveNotLoadedHint: '点击「调取自上次」，查看上次标记之后新增或修改的记录。',
      emptyRetrieve: '自上次调取以来没有新增或修改记录',
      emptyRetrieveHint: '新保存或修改的报销会自动出现在下一次调取里。',
      emptyRetrieveFirst: '还没有可调取的记录',
      historyTitle: '最近调取记录',
      historyEmpty: '还没有调取记录。',
      historyItem: '{time} · {count} 条 · {amount}',
      historySince: '起点：{time}',
      historyFirst: '首次调取',
      emptyUndone: '没有已撤销的记录',
      emptyUndoneHint: '撤销后的记录会保留在这里，可以随时恢复。',
      undoneTitle: '已撤销记录',
      storageNote: '本地保存，不上传云端 · 数据目录：',
      copyEntryTitle: '报销项目',
      copyProjectLabel: '报销项目 {n}',
      copyContentLabel: '内容：',
      copyAmountLabel: '金额：',
      copyMonthLabel: '归属月份：',
      copyInvoicesLabel: '发票：',
      copyPaymentsLabel: '原始支付记录：',
      copyNone: '无',
      copyMonthlyTitle: '【本月报销汇总】',
      copyRetrievalTitle: '【本次调取报销】',
      copyMonthLine: '月份：{month}',
      copyCountTotal: '共 {count} 条，合计 {amount}',
      copyRange: '调取范围：{since} 至 {asOf}',
      fileDownload: '下载',
      fileRemove: '移除',
      fileSeparator: '；',
      errorInvalidAmount: '金额格式不正确，请输入最多两位小数的正数。',
      errorInvalidInput: '请填写报销内容文字，并检查输入。',
      errorInvalidMonth: '请选择有效的报销月份。',
      errorInvalidFile: '附件不存在或上传位置不正确，请重新上传。',
      errorTooManyFiles: '每类附件最多上传 40 个。',
      errorTooManyFilesDropped: '每类最多 40 个文件；已添加 {added} 个，另有 {skipped} 个未添加。',
      errorFileTooLarge: '单个文件不能超过 40 MB。',
      errorFileEmpty: '不能上传空文件。',
      errorFileInUse: '这个附件已被引用，暂时不能删除。',
      errorNotFound: '没有找到这条记录或附件。',
      errorMethodNotAllowed: '这个操作暂时不受支持。',
      errorRequestTooLarge: '填写内容过长，无法保存。',
      errorInvalidJson: '请求格式不正确。',
      errorRequestAborted: '请求已中断，请重试。',
      errorInternal: '本地数据保存失败，请稍后重试。',
      errorBadResponse: '本地归档服务返回了无法识别的内容。',
      errorNetwork: '无法连接本地归档服务，请确认 DSH 仍在运行。',
      errorGeneric: '操作失败，请重试。',
    };

    const EN = {
      navLabel: 'Reimbursements',
      title: 'Reimbursement organizer',
      subtitle: 'Monthly archive · retrieval checkpoints · automatic drafts',
      headerRetrieve: 'Retrieve new',
      retrieving: 'Retrieving…',
      tabArchive: 'Archive',
      tabRetrieve: 'Retrieve',
      tabUndone: 'Undone',
      loading: 'Reading reimbursement data…',
      loadFailed: 'The reimbursement data could not be loaded',
      retry: 'Try again',
      dismiss: 'Dismiss',
      working: 'Working…',
      newSinceLast: '{count} new or modified since the last retrieval',
      newSinceLastNone: 'Nothing new or modified since the last retrieval',
      pendingFirstRetrieve: '{count} entries await the first retrieval',
      pendingFirstRetrieveNone: 'No retrieval yet',
      formTitle: 'Add a reimbursement',
      formHint: 'Save the form as one entry. The draft is kept automatically and clears only after a successful save.',
      textLabel: 'Reimbursement text',
      textPlaceholder: 'Example: December client visit train tickets, Beijing to Shanghai and back.',
      amountLabel: 'Amount (CNY)',
      amountPlaceholder: '0.00',
      monthFieldLabel: 'Reimbursement month',
      invoicesLabel: 'Invoice files',
      paymentsLabel: 'Original payment records',
      invoicesHint: 'PDFs, images or other receipt files. Choose files or drop several here. Up to 40 MB each and 40 per group.',
      paymentsHint: 'Payment screenshots, bank transfers, WeChat or Alipay records, and similar proof. Choose files or drop several here. Up to 40 MB each and 40 per group.',
      dropRelease: 'Drop to upload (multiple files allowed)',
      chooseInvoices: 'Choose invoice files',
      choosePayments: 'Choose payment records',
      uploadingCount: 'Uploading {count} files…',
      saveEntry: 'Save as one entry',
      savingEntry: 'Saving…',
      draftSaving: 'Saving draft…',
      draftSavedAt: 'Draft saved {time}',
      draftRestored: 'Restored the previous, unsaved draft.',
      formErrorEmptyText: 'Enter the reimbursement text.',
      formErrorAmount: 'Enter an amount greater than 0 with at most two decimal places.',
      formErrorMonth: 'Choose the reimbursement month.',
      formErrorUploading: 'Files are still uploading. Wait before saving.',
      viewMonth: 'View month',
      monthOption: '{month} ({count} entries)',
      monthOptionCurrent: '{month} ({count} entries, current month)',
      monthSummary: '{month} · {count} entries',
      monthTotal: 'Total {amount}',
      monthlyTitle: 'Monthly archive',
      copyMonth: 'Copy the whole month',
      emptyMonth: 'No reimbursement entries in this month',
      emptyMonthHint: 'Fill in the form above. Saved entries will appear here in their own cards.',
      noInvoices: 'No invoice uploaded',
      noPayments: 'No payment record uploaded',
      copyThis: 'Copy this card',
      editEntry: 'Edit / add files',
      editTitle: 'Edit this entry',
      editHint: 'Change the text, amount or month, and add or remove attachments. Choose files or drop several at once. Changes are written only when you choose Save changes; leaving the panel discards unsaved edits.',
      saveChanges: 'Save changes',
      cancelEdit: 'Cancel',
      finishEditFirst: 'Save or cancel the current edit first.',
      entryUpdated: 'Changes saved.',
      modifiedAt: 'Modified {time}',
      undoEntry: 'Undo this entry',
      restoreEntry: 'Restore this entry',
      recordedAt: 'Recorded {time}',
      undoneAt: 'Undone {time}',
      entryMonthLabel: 'Month: {month}',
      entrySaved: 'Saved as one entry.',
      undoDone: 'Entry undone. Restore it from Undone.',
      restoreDone: 'Entry restored.',
      undoAction: 'Restore',
      viewEntry: 'View',
      missingAttachmentsHint: 'The saved card will flag the missing group; use Edit / add files on the card to fill it in.',
      missingAttachmentsHintEdit: 'The saved card will flag the missing group.',
      removeFileConfirm: 'Remove attachment "{name}"? This takes effect when you save.',
      cancelRemove: 'Cancel removal',
      copied: 'Copied to the clipboard.',
      copyFailed: 'Copy failed. Select the text and copy it manually.',
      retrieveTitle: 'Retrieve since the last checkpoint',
      retrieveHint: 'This shows only active entries added or modified after the previous retrieval checkpoint. Viewing does not move the checkpoint; choosing Mark this retrieval does.',
      retrieveButton: 'Retrieve since last',
      retrieveAgain: 'Retrieve again',
      retrieveSince: 'Previous retrieval',
      retrieveSinceNever: 'No retrieval yet',
      retrieveAsOf: 'This retrieval',
      retrieveCount: '{count} entries',
      retrieveTotalLabel: 'Total amount',
      markRetrieved: 'Mark this retrieval',
      marking: 'Marking…',
      marked: 'This retrieval is marked',
      markedDetail: 'Saved to retrieval history; the next retrieval continues from this time.',
      markHint: 'After this mark, these entries will not appear in the next retrieval again; editing one later brings it back.',
      markSaved: 'This retrieval was marked.',
      markNoop: 'These entries were already marked.',
      copyRetrieve: 'Copy all retrieved entries',
      retrieveNotLoaded: 'No retrieval loaded yet',
      retrieveNotLoadedHint: 'Choose Retrieve since last to see the entries added or modified after the previous checkpoint.',
      emptyRetrieve: 'Nothing new or modified since the previous retrieval',
      emptyRetrieveHint: 'Newly saved or modified reimbursements will appear in the next retrieval.',
      emptyRetrieveFirst: 'No entries to retrieve yet',
      historyTitle: 'Recent retrieval checkpoints',
      historyEmpty: 'No retrieval checkpoints yet.',
      historyItem: '{time} · {count} entries · {amount}',
      historySince: 'Started at: {time}',
      historyFirst: 'First retrieval',
      emptyUndone: 'No undone entries',
      emptyUndoneHint: 'Undone entries stay here and can be restored at any time.',
      undoneTitle: 'Undone entries',
      storageNote: 'Stored locally; nothing is uploaded · Data folder:',
      copyEntryTitle: 'Reimbursement item',
      copyProjectLabel: 'Reimbursement item {n}',
      copyContentLabel: 'Content: ',
      copyAmountLabel: 'Amount: ',
      copyMonthLabel: 'Month: ',
      copyInvoicesLabel: 'Invoices: ',
      copyPaymentsLabel: 'Original payment records: ',
      copyNone: 'None',
      copyMonthlyTitle: '[Monthly reimbursement summary]',
      copyRetrievalTitle: '[Retrieved reimbursements]',
      copyMonthLine: 'Month: {month}',
      copyCountTotal: '{count} entries, total {amount}',
      copyRange: 'Retrieval range: {since} to {asOf}',
      fileDownload: 'Download',
      fileRemove: 'Remove',
      fileSeparator: '; ',
      errorInvalidAmount: 'Enter an amount greater than 0 with at most two decimal places.',
      errorInvalidInput: 'Fill in the reimbursement text and check the input.',
      errorInvalidMonth: 'Choose a valid reimbursement month.',
      errorInvalidFile: 'An attachment is missing or does not match its upload slot. Upload it again.',
      errorTooManyFiles: 'Each attachment group can contain at most 40 files.',
      errorTooManyFilesDropped: 'Each group allows at most 40 files; added {added} and skipped {skipped}.',
      errorFileTooLarge: 'Each file must be 40 MB or smaller.',
      errorFileEmpty: 'Empty files cannot be uploaded.',
      errorFileInUse: 'This attachment is still used by the draft or an entry and cannot be removed.',
      errorNotFound: 'The entry or attachment was not found.',
      errorMethodNotAllowed: 'This action is not supported.',
      errorRequestTooLarge: 'The content is too large to save.',
      errorInvalidJson: 'The request format is invalid.',
      errorRequestAborted: 'The request was interrupted. Try again.',
      errorInternal: 'The local archive could not save the data. Try again.',
      errorBadResponse: 'The local archive service returned an unexpected response.',
      errorNetwork: 'Cannot reach the local archive service. Make sure DSH is still running.',
      errorGeneric: 'The action failed. Try again.',
    };

    const ERROR_KEYS = {
      'invalid-amount': 'errorInvalidAmount',
      'invalid-input': 'errorInvalidInput',
      'invalid-month': 'errorInvalidMonth',
      'invalid-file': 'errorInvalidFile',
      'too-many-files': 'errorTooManyFiles',
      'file-too-large': 'errorFileTooLarge',
      'file-empty': 'errorFileEmpty',
      'file-in-use': 'errorFileInUse',
      'not-found': 'errorNotFound',
      'method-not-allowed': 'errorMethodNotAllowed',
      'request-too-large': 'errorRequestTooLarge',
      'invalid-json': 'errorInvalidJson',
      'request-aborted': 'errorRequestAborted',
      internal: 'errorInternal',
      'bad-response': 'errorBadResponse',
      network: 'errorNetwork',
    };

    let translate = (key) => ZH[key] || key;

    function template(text, params) {
      if (!params) return text;
      return String(text).replace(/\{(\w+)\}/g, (whole, key) =>
        params[key] === undefined ? whole : String(params[key]));
    }

    function tr(key, params) {
      return template(translate(key), params);
    }

    function pad2(value) {
      return String(value).padStart(2, '0');
    }

    function currentMonthString() {
      const now = new Date();
      return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}`;
    }

    function formatDateTime(iso, withSeconds) {
      if (!iso) return '';
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return String(iso);
      const datePart = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
      const timePart = `${pad2(date.getHours())}:${pad2(date.getMinutes())}${withSeconds ? `:${pad2(date.getSeconds())}` : ''}`;
      return `${datePart} ${timePart}`;
    }

    function formatMoney(cents) {
      const value = Number.isFinite(Number(cents)) ? Number(cents) : 0;
      const whole = Math.floor(value / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return `¥${whole}.${pad2(Math.abs(value % 100))}`;
    }

    function amountInputFromCents(cents) {
      const value = Number.isFinite(Number(cents)) ? Number(cents) : 0;
      return (value / 100).toFixed(2);
    }

    function formatFileSize(size) {
      if (!Number.isFinite(size) || size < 0) return '';
      if (size < 1024) return `${size} B`;
      if (size < 1024 * 1024) return `${(size / 1024).toFixed(size < 10 * 1024 ? 1 : 0)} KB`;
      return `${(size / (1024 * 1024)).toFixed(1)} MB`;
    }

    function byNewest(a, b) {
      return Date.parse(b.createdAt) - Date.parse(a.createdAt);
    }

    function byOldest(a, b) {
      return Date.parse(a.createdAt) - Date.parse(b.createdAt);
    }

    function byUndoneNewest(a, b) {
      return Date.parse(b.undoneAt || b.updatedAt || b.createdAt) -
        Date.parse(a.undoneAt || a.updatedAt || a.createdAt);
    }

    function emptyDraftClient(month) {
      return {
        text: '',
        amountText: '',
        month: month || currentMonthString(),
        invoices: [],
        payments: [],
      };
    }

    function draftFromWire(wire) {
      const value = wire && typeof wire === 'object' ? wire : {};
      return {
        text: typeof value.text === 'string' ? value.text : '',
        amountText: typeof value.amountText === 'string' ? value.amountText : '',
        month: value.month || currentMonthString(),
        invoices: Array.isArray(value.invoices) ? value.invoices : [],
        payments: Array.isArray(value.payments) ? value.payments : [],
        updatedAt: value.updatedAt || null,
      };
    }

    function draftPayload(draft) {
      return {
        text: draft.text,
        amountText: draft.amountText,
        month: draft.month,
        invoiceIds: draft.invoices.map((file) => file.id),
        paymentIds: draft.payments.map((file) => file.id),
      };
    }

    function sameDraft(a, b) {
      if (a.text !== b.text || a.amountText !== b.amountText || a.month !== b.month) return false;
      if (a.invoices.length !== b.invoices.length || a.payments.length !== b.payments.length) return false;
      for (let index = 0; index < a.invoices.length; index += 1) {
        if (a.invoices[index].id !== b.invoices[index].id) return false;
      }
      for (let index = 0; index < a.payments.length; index += 1) {
        if (a.payments[index].id !== b.payments[index].id) return false;
      }
      return true;
    }

    function draftHasContent(draft) {
      return Boolean(draft.text.trim() || draft.amountText.trim() || draft.invoices.length || draft.payments.length);
    }

    function validAmountText(value) {
      const raw = String(value || '').trim().replace(/[¥￥,\s]/g, '');
      if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(raw)) return false;
      return Number(raw) > 0;
    }

    function normalizeClientState(raw) {
      const state = raw && typeof raw === 'object' ? raw : {};
      const retrieval = state.retrieval && typeof state.retrieval === 'object' ? state.retrieval : {};
      return {
        ...state,
        entries: Array.isArray(state.entries) ? state.entries : [],
        draft: draftFromWire(state.draft),
        retrieval: {
          lastMarkedAt: typeof retrieval.lastMarkedAt === 'string' ? retrieval.lastMarkedAt : null,
          history: Array.isArray(retrieval.history) ? retrieval.history : [],
        },
      };
    }

    function makeError(code, message) {
      const error = new Error(message || code);
      error.code = code;
      return error;
    }

    function uiError(error) {
      if (error && error.code && ERROR_KEYS[error.code]) {
        return tr(ERROR_KEYS[error.code]);
      }
      if (error && error.message) return error.message;
      return tr('errorGeneric');
    }

    async function api(method, path, body, options) {
      const init = {
        method,
        credentials: 'same-origin',
        headers: {},
        keepalive: Boolean(options && options.keepalive),
      };
      if (body !== undefined) {
        init.headers['content-type'] = 'application/json';
        init.body = JSON.stringify(body);
      }
      let response;
      try {
        response = await fetch(BASE + path, init);
      } catch {
        throw makeError('network');
      }
      let text;
      try {
        text = await response.text();
      } catch {
        throw makeError('bad-response');
      }
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw makeError('bad-response');
      }
      if (!response.ok || data.ok === false) {
        throw makeError(data.code || 'bad-response', data.error || '');
      }
      return data;
    }

    async function uploadFile(kind, file) {
      if (file.size > MAX_UPLOAD_BYTES) throw makeError('file-too-large');
      const url = `${BASE}/files?kind=${encodeURIComponent(kind)}&name=${encodeURIComponent(file.name || 'file')}`;
      let response;
      try {
        response = await fetch(url, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': file.type || 'application/octet-stream' },
          body: file,
        });
      } catch {
        throw makeError('network');
      }
      let text;
      try {
        text = await response.text();
      } catch {
        throw makeError('bad-response');
      }
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw makeError('bad-response');
      }
      if (!response.ok || data.ok === false) throw makeError(data.code || 'bad-response', data.error || '');
      return data.file;
    }

    function fileUrl(file, download) {
      return `${BASE}/files/${encodeURIComponent(file.id)}${download ? '?download=1' : ''}`;
    }

    async function copyToClipboard(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return;
      }
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      area.style.top = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (!ok) throw new Error('copy failed');
    }

    function fileNames(files) {
      if (!files || !files.length) return tr('copyNone');
      return files.map((file) => file.name).join(tr('fileSeparator'));
    }

    function copyEntryFields(entry) {
      return [
        tr('copyContentLabel') + entry.text,
        tr('copyAmountLabel') + formatMoney(entry.amountCents),
        tr('copyMonthLabel') + entry.month,
        tr('copyInvoicesLabel') + fileNames(entry.invoices),
        tr('copyPaymentsLabel') + fileNames(entry.payments),
      ].join('\n');
    }

    function copyEntryText(entry) {
      return `${tr('copyEntryTitle')}\n${copyEntryFields(entry)}`;
    }

    function copyGroupText(title, entries, metaLines) {
      const blocks = entries.map((entry, index) =>
        `${tr('copyProjectLabel', { n: index + 1 })}\n${copyEntryFields(entry)}`);
      return [title, ...metaLines, '', blocks.join('\n\n')].join('\n');
    }

    function copyMonthlyText(entries, month) {
      const total = entries.reduce((sum, entry) => sum + (entry.amountCents || 0), 0);
      return copyGroupText(tr('copyMonthlyTitle'), entries, [
        tr('copyMonthLine', { month }),
        tr('copyCountTotal', { count: entries.length, amount: formatMoney(total) }),
      ]);
    }

    function copyRetrievalText(view) {
      return copyGroupText(tr('copyRetrievalTitle'), view.entries, [
        tr('copyRange', {
          since: view.since ? formatDateTime(view.since, true) : tr('historyFirst'),
          asOf: formatDateTime(view.asOf, true),
        }),
        tr('copyCountTotal', { count: view.entries.length, amount: formatMoney(view.totalCents) }),
      ]);
    }

    const GLYPHS = {
      copy: [
        ['rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }],
        ['path', { d: 'M5 15V6a2 2 0 0 1 2-2h9' }],
      ],
      edit: [
        ['path', { d: 'M4 20h4l10-10-4-4L4 16z' }],
        ['path', { d: 'm13.5 6.5 4 4' }],
      ],
      undo: [
        ['path', { d: 'M9 14 4 9l5-5' }],
        ['path', { d: 'M4 9h9a7 7 0 0 1 0 14h-2' }],
      ],
      restore: [
        ['path', { d: 'm15 14 5-5-5-5' }],
        ['path', { d: 'M20 9h-9a7 7 0 0 0 0 14h2' }],
      ],
      upload: [
        ['path', { d: 'M12 16V4' }],
        ['path', { d: 'm7 9 5-5 5 5' }],
        ['path', { d: 'M5 20h14' }],
      ],
      download: [
        ['path', { d: 'M12 4v12' }],
        ['path', { d: 'm7 11 5 5 5-5' }],
        ['path', { d: 'M5 20h14' }],
      ],
      file: [
        ['path', { d: 'M7 3h7l4 4v14H7z' }],
        ['path', { d: 'M14 3v4h4' }],
      ],
      close: [
        ['path', { d: 'M6 6l12 12M18 6 6 18' }],
      ],
      check: [
        ['path', { d: 'm5 12 4.5 4.5L19 7' }],
      ],
      warning: [
        ['path', { d: 'M12 3.5 22 20H2z' }],
        ['path', { d: 'M12 9v5M12 17.2v.2' }],
      ],
      info: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'M12 11v6M12 7.2v.2' }],
      ],
      refresh: [
        ['path', { d: 'M20 11a8 8 0 0 0-14.5-4.5L4 8' }],
        ['path', { d: 'M4 4v4h4' }],
        ['path', { d: 'M4 13a8 8 0 0 0 14.5 4.5L20 16' }],
        ['path', { d: 'M20 20v-4h-4' }],
      ],
    };

    function Glyph(props) {
      const size = props.size || 16;
      const shapes = GLYPHS[props.name] || [];
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block', flex: 'none' },
      }, shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })));
    }

    function ReceiptMark(props) {
      const size = props.size || 20;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 36 36',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
        className: 'rb-receipt',
      },
        h('path', { d: 'M10.5 6.5h15v23l-2.5-1.8-2.5 1.8-2.5-1.8-2.5 1.8-2.5-1.8-2.5 1.8z' }),
        h('path', { d: 'M14 12.2h8M14 16h8M14 19.8h4.2' }),
        h('circle', { cx: 24.3, cy: 23.6, r: 4.8, fill: 'currentColor', stroke: 'none' }),
        h('path', { d: 'm22 23.7 1.5 1.5 2.8-3', stroke: 'var(--dsw-alias-bg-base, #fff)', strokeWidth: 1.6 }),
      );
    }

    const CSS = `
      .rb-root { height: 100%; min-height: 0; display: flex; flex-direction: column; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); overflow: hidden; }
      .rb-header { flex: none; padding: 18px 24px 0; border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); }
      .rb-headrow { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
      .rb-mark { display: inline-flex; align-items: center; color: var(--dsw-alias-brand-primary); flex: none; }
      .rb-receipt { display: block; }
      .rb-headline { min-width: 0; }
      .rb-title { margin: 0; font-size: 18px; line-height: 1.25; font-weight: 650; letter-spacing: 0.01em; }
      .rb-subtitle { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .rb-spacer { flex: 1 1 auto; }
      .rb-new-indicator { color: var(--dsw-alias-label-secondary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; padding: 4px 9px; font-size: 11.5px; white-space: nowrap; }
      .rb-btn { height: 32px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12.5px; line-height: 1; cursor: pointer; text-decoration: none; white-space: nowrap; }
      .rb-btn:hover:not(:disabled) { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
      .rb-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      .rb-btn-primary { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
      .rb-btn-primary:hover:not(:disabled) { color: var(--dsw-alias-bg-base); opacity: 0.9; }
      .rb-btn-danger { color: var(--dsw-alias-state-error-primary); }
      .rb-btn-danger:hover:not(:disabled) { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
      .rb-btn-success { color: var(--dsw-alias-state-success-primary); }
      .rb-btn-success:hover:not(:disabled) { border-color: var(--dsw-alias-state-success-primary); color: var(--dsw-alias-state-success-primary); }
      .rb-btn-small { height: 28px; padding: 0 9px; font-size: 11.5px; }
      .rb-btn-badge { min-width: 18px; height: 18px; padding: 0 5px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-brand-primary); font-size: 11px; font-variant-numeric: tabular-nums; }
      .rb-tabs { display: flex; gap: 2px; margin-top: 14px; overflow-x: auto; }
      .rb-tab { appearance: none; flex: none; border: none; border-bottom: 2px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary); padding: 8px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap; }
      .rb-tab:hover { color: var(--dsw-alias-label-primary); }
      .rb-tab.is-active { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-brand-primary); font-weight: 600; }
      .rb-tab:disabled { opacity: 0.55; cursor: default; }
      .rb-tab-count { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 11px; font-variant-numeric: tabular-nums; }
      .rb-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 18px 24px 30px; }
      .rb-inner { max-width: 1080px; margin: 0 auto; }
      .rb-footer { flex: none; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 24px; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .rb-path { color: var(--dsw-alias-label-secondary); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; word-break: break-all; }
      .rb-banner { position: sticky; top: 0; z-index: 3; display: flex; align-items: center; gap: 10px; padding: 9px 10px 9px 12px; margin-bottom: 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); font-size: 12.5px; }
      .rb-banner.is-success { border-color: var(--dsw-alias-state-success-primary); }
      .rb-banner.is-error { border-color: var(--dsw-alias-state-error-primary); }
      .rb-banner.is-info { border-color: var(--dsw-alias-brand-primary); }
      .rb-banner-icon { display: inline-flex; flex: none; }
      .rb-banner.is-success .rb-banner-icon { color: var(--dsw-alias-state-success-primary); }
      .rb-banner.is-error .rb-banner-icon { color: var(--dsw-alias-state-error-primary); }
      .rb-banner.is-info .rb-banner-icon { color: var(--dsw-alias-brand-primary); }
      .rb-banner-text { flex: 1 1 auto; min-width: 0; word-break: break-word; }
      .rb-banner-action { appearance: none; flex: none; border: 1px solid var(--dsw-alias-border-l2); border-radius: 7px; background: transparent; color: var(--dsw-alias-label-primary); padding: 3px 9px; font: inherit; font-size: 12px; cursor: pointer; }
      .rb-banner-action:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
      .rb-banner-action:disabled { opacity: 0.5; cursor: not-allowed; }
      .rb-icon-btn { width: 26px; height: 26px; flex: none; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); padding: 0; cursor: pointer; text-decoration: none; }
      .rb-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .rb-icon-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .rb-card { background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; padding: 16px; }
      .rb-form { margin-bottom: 18px; }
      .rb-section-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
      .rb-section-title { margin: 0; font-size: 14px; font-weight: 650; }
      .rb-hint { margin: 5px 0 0; max-width: 760px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55; }
      .rb-field { margin-top: 13px; min-width: 0; }
      .rb-label { display: block; margin-bottom: 6px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; }
      .rb-input, .rb-select, .rb-textarea { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; padding: 0 10px; font: inherit; font-size: 12.5px; }
      .rb-input, .rb-select { height: 34px; }
      .rb-textarea { min-height: 92px; padding: 9px 10px; line-height: 1.6; resize: vertical; }
      .rb-input::placeholder, .rb-textarea::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.65; }
      .rb-input:focus, .rb-select:focus, .rb-textarea:focus { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 0; border-color: var(--dsw-alias-brand-primary); }
      .rb-input:disabled, .rb-select:disabled { opacity: 0.65; cursor: not-allowed; }
      .rb-record.is-editing { border-color: var(--dsw-alias-brand-primary); }
      .rb-editor { display: block; }
      .rb-editor:focus { outline: none; }
      .rb-field-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
      .rb-upload-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; margin-top: 13px; }
      .rb-file-box { position: relative; min-width: 0; padding: 11px 12px; border: 1px dashed var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-layer-2); }
      .rb-file-box.is-dragover { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-1); }
      .rb-drop-target { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; border-radius: 9px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-brand-primary); font-size: 12px; font-weight: 600; pointer-events: none; }
      .rb-file-box-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .rb-file-box .rb-label { margin-bottom: 0; }
      .rb-upload-hint { margin-top: 5px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.5; }
      .rb-uploading { display: flex; align-items: center; gap: 7px; margin-top: 8px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
      .rb-file-list { display: flex; flex-direction: column; gap: 5px; margin-top: 9px; }
      .rb-file-row { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 4px 5px 4px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px; background: var(--dsw-alias-bg-layer-1); }
      .rb-file-main { display: flex; align-items: center; gap: 6px; flex: 1 1 auto; min-width: 0; color: var(--dsw-alias-label-primary); text-decoration: none; font-size: 11.5px; }
      .rb-file-main:hover { color: var(--dsw-alias-brand-primary); }
      .rb-file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .rb-file-size { flex: none; color: var(--dsw-alias-label-secondary); font-size: 10.5px; white-space: nowrap; }
      .rb-form-error { display: flex; align-items: flex-start; gap: 7px; margin-top: 12px; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.5; }
      .rb-form-warn { display: flex; align-items: flex-start; gap: 7px; margin-top: 12px; color: var(--dsw-alias-state-warn-primary); font-size: 12px; line-height: 1.5; }
      .rb-confirm { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 12px; padding: 9px 10px; border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 9px; background: var(--dsw-alias-bg-layer-2); }
      .rb-confirm-text { flex: 1 1 auto; min-width: 0; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.5; }
      .rb-form-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex-wrap: wrap; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
      .rb-draft { display: inline-flex; align-items: center; gap: 6px; min-height: 20px; margin-right: auto; color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
      .rb-draft.is-error { color: var(--dsw-alias-state-error-primary); }
      .rb-spinner { width: 12px; height: 12px; display: inline-block; flex: none; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: rb-spin 0.8s linear infinite; }
      .rb-month-bar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 2px 0 12px; }
      .rb-month-heading { margin: 0 4px 0 0; font-size: 14px; font-weight: 650; }
      .rb-month-bar .rb-select { width: auto; min-width: 150px; }
      .rb-month-facts { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .rb-record-list { display: flex; flex-direction: column; gap: 10px; }
      .rb-record { padding: 14px 16px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
      .rb-record.is-undone { opacity: 0.82; }
      .rb-record-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
      .rb-record-heading { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .rb-record-time, .rb-record-month { color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .rb-amount { color: var(--dsw-alias-label-primary); font-size: 15px; font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .rb-record-text { margin: 9px 0 11px; white-space: pre-wrap; word-break: break-word; font-size: 12.5px; line-height: 1.65; }
      .rb-record-files { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
      .rb-file-group { min-width: 0; }
      .rb-file-group-label { margin-bottom: 4px; color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 600; }
      .rb-file-group-list { display: flex; flex-direction: column; gap: 5px; }
      .rb-file-group-empty { color: var(--dsw-alias-label-secondary); font-size: 11.5px; padding: 3px 0; }
      .rb-record-foot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 12px; padding-top: 10px; border-top: 1px dashed var(--dsw-alias-border-l1); }
      .rb-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 36px 20px; border: 1px dashed var(--dsw-alias-border-l2); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); text-align: center; color: var(--dsw-alias-label-secondary); }
      .rb-empty-mark { color: var(--dsw-alias-border-l2); }
      .rb-empty-title { color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600; }
      .rb-empty-hint { max-width: 420px; font-size: 12px; line-height: 1.55; }
      .rb-retrieve-card { margin-bottom: 14px; }
      .rb-meta-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 14px; }
      .rb-meta-item { min-width: 0; padding: 9px 11px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-2); }
      .rb-meta-label { display: block; margin-bottom: 2px; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .rb-meta-value { display: block; font-size: 12px; font-weight: 600; word-break: break-word; font-variant-numeric: tabular-nums; }
      .rb-retrieve-toolbar { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
      .rb-total { margin-right: auto; color: var(--dsw-alias-label-primary); font-size: 12.5px; font-weight: 600; }
      .rb-marked { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; color: var(--dsw-alias-state-success-primary); font-size: 12px; }
      .rb-mark-hint { margin-top: 9px; }
      .rb-history { margin-top: 16px; }
      .rb-history-title { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; font-weight: 650; }
      .rb-history-row { padding: 8px 0; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 11.5px; }
      .rb-history-main { color: var(--dsw-alias-label-primary); }
      .rb-history-sub { margin-top: 2px; color: var(--dsw-alias-label-secondary); }
      .rb-inline-loading { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 120px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
      .rb-center { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 36px; text-align: center; }
      .rb-center .rb-receipt { color: var(--dsw-alias-brand-primary); }
      .rb-center.is-error .rb-receipt { color: var(--dsw-alias-state-error-primary); }
      .rb-tab:focus-visible, .rb-btn:focus-visible, .rb-icon-btn:focus-visible, .rb-banner-action:focus-visible, .rb-input:focus-visible, .rb-select:focus-visible, .rb-textarea:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      @keyframes rb-spin { to { transform: rotate(360deg); } }
      @media (max-width: 820px) {
        .rb-header { padding: 14px 16px 0; }
        .rb-body { padding: 14px 16px 24px; }
        .rb-footer { padding: 8px 16px; }
        .rb-field-grid, .rb-upload-grid, .rb-record-files, .rb-meta-grid { grid-template-columns: minmax(0, 1fr); }
        .rb-title { font-size: 16px; }
        .rb-new-indicator { order: 5; }
      }
      @media (prefers-reduced-motion: reduce) {
        .rb-spinner { animation: none; border-right-color: currentColor; opacity: 0.65; }
      }
    `;

    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false, message: '' };
      }

      static getDerivedStateFromError(error) {
        return { failed: true, message: error && error.message ? error.message : String(error) };
      }

      componentDidCatch(error) {
        if (typeof console !== 'undefined') console.error('reimbursement-organizer: panel failed', error);
      }

      render() {
        if (this.state.failed) {
          return h('div', { className: 'rb-root' },
            h('div', { className: 'rb-center is-error' },
              h(ReceiptMark, { size: 38 }),
              h('strong', { className: 'rb-empty-title' }, tr('loadFailed')),
              h('span', { className: 'rb-empty-hint' }, this.state.message)));
        }
        return this.props.children;
      }
    }

    function FileRow(props) {
      const file = props.file;
      return h('div', { className: 'rb-file-row' },
        h('a', {
          className: 'rb-file-main',
          href: fileUrl(file, false),
          target: '_blank',
          rel: 'noreferrer',
          title: file.name,
        },
          h(Glyph, { name: 'file', size: 14 }),
          h('span', { className: 'rb-file-name' }, file.name),
          h('span', { className: 'rb-file-size' }, formatFileSize(file.size))),
        h('a', {
          className: 'rb-icon-btn',
          href: fileUrl(file, true),
          title: tr('fileDownload'),
          'aria-label': `${tr('fileDownload')} ${file.name}`,
        }, h(Glyph, { name: 'download', size: 14 })),
        props.onRemove
          ? h('button', {
            type: 'button',
            className: 'rb-icon-btn',
            onClick: props.onRemove,
            title: tr('fileRemove'),
            'aria-label': `${tr('fileRemove')} ${file.name}`,
            disabled: Boolean(props.disabled),
          }, h(Glyph, { name: 'close', size: 14 }))
          : null);
    }

    function FileGroup(props) {
      return h('div', { className: 'rb-file-group' },
        h('div', { className: 'rb-file-group-label' }, props.label),
        props.files && props.files.length
          ? h('div', { className: 'rb-file-group-list' },
            props.files.map((file) => h(FileRow, { key: file.id, file })))
          : h('div', { className: 'rb-file-group-empty' }, props.emptyText));
    }

    function EmptyState(props) {
      return h('div', { className: 'rb-empty' },
        h('span', { className: 'rb-empty-mark' }, h(ReceiptMark, { size: 32 })),
        h('strong', { className: 'rb-empty-title' }, props.title),
        props.hint ? h('span', { className: 'rb-empty-hint' }, props.hint) : null);
    }

    function NoticeBar(props) {
      const notice = props.notice;
      return h('div', {
        className: `rb-banner is-${notice.kind || 'info'}`,
        role: notice.kind === 'error' ? 'alert' : 'status',
      },
        h('span', { className: 'rb-banner-icon' },
          h(Glyph, { name: notice.kind === 'success' ? 'check' : notice.kind === 'error' ? 'warning' : 'info', size: 16 })),
        h('span', { className: 'rb-banner-text' }, notice.text),
        notice.action
          ? h('button', {
            type: 'button',
            className: 'rb-banner-action',
            onClick: notice.action.onClick,
            disabled: Boolean(props.actionsDisabled),
            title: props.actionsDisabled ? tr('finishEditFirst') : undefined,
          }, notice.action.label)
          : null,
        h('button', {
          type: 'button',
          className: 'rb-icon-btn',
          onClick: props.onClose,
          title: tr('dismiss'),
          'aria-label': tr('dismiss'),
        }, h(Glyph, { name: 'close', size: 14 })));
    }

    function isFileDrag(event) {
      const transfer = event && event.dataTransfer;
      if (!transfer) return false;
      if (transfer.files && transfer.files.length > 0) return true;
      if (!transfer.types) return false;
      for (let index = 0; index < transfer.types.length; index += 1) {
        if (transfer.types[index] === 'Files') return true;
      }
      return false;
    }

    function UploadBox(props) {
      const invoice = props.kind === 'invoice';
      const [dragActive, setDragActive] = useState(false);
      const inputRef = useRef(null);
      const dragDepthRef = useRef(0);
      const uploading = props.uploading || 0;
      const unavailable = Boolean(props.disabled) || uploading > 0;
      const removeDisabled = unavailable || Boolean(props.actionsDisabled);
      const label = invoice ? tr('invoicesLabel') : tr('paymentsLabel');
      const hint = invoice ? tr('invoicesHint') : tr('paymentsHint');
      const choose = invoice ? tr('chooseInvoices') : tr('choosePayments');
      const files = Array.isArray(props.files) ? props.files : [];

      function submit(fileList) {
        if (unavailable) return;
        const accepted = Array.from(fileList || []);
        if (accepted.length) props.onFiles(accepted);
      }

      function handleDragEnter(event) {
        if (!isFileDrag(event)) return;
        event.preventDefault();
        dragDepthRef.current += 1;
        if (!unavailable) setDragActive(true);
      }

      function handleDragOver(event) {
        if (!isFileDrag(event)) return;
        event.preventDefault();
        event.stopPropagation();
        if (unavailable) {
          if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
          return;
        }
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
        setDragActive(true);
      }

      function handleDragLeave(event) {
        if (!isFileDrag(event)) return;
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) setDragActive(false);
      }

      function handleDrop(event) {
        if (!isFileDrag(event)) return;
        event.preventDefault();
        event.stopPropagation();
        dragDepthRef.current = 0;
        setDragActive(false);
        if (unavailable) return;
        submit(event.dataTransfer ? event.dataTransfer.files : []);
      }

      return h('div', {
        className: `rb-file-box${dragActive && !unavailable ? ' is-dragover' : ''}`,
        onDragEnter: handleDragEnter,
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
      },
        h('div', { className: 'rb-file-box-head' },
          h('span', { className: 'rb-label' }, label),
          h('button', {
            type: 'button',
            className: 'rb-btn rb-btn-small',
            disabled: unavailable,
            onClick: () => {
              if (!unavailable && inputRef.current) inputRef.current.click();
            },
          },
            h(Glyph, { name: 'upload', size: 14 }),
            choose)),
        h('div', { className: 'rb-upload-hint' }, hint),
        h('input', {
          ref: inputRef,
          type: 'file',
          multiple: true,
          style: { display: 'none' },
          'aria-label': choose,
          disabled: unavailable,
          onChange: (event) => {
            const list = event.currentTarget.files ? Array.from(event.currentTarget.files) : [];
            event.currentTarget.value = '';
            submit(list);
          },
        }),
        uploading > 0
          ? h('div', {
            className: 'rb-uploading',
            role: 'status',
            'aria-live': 'polite',
          },
            h('span', { className: 'rb-spinner' }),
            tr('uploadingCount', { count: uploading }))
          : null,
        files.length
          ? h('div', { className: 'rb-file-list' },
            files.map((file) => h(FileRow, {
              key: file.id,
              file,
              disabled: removeDisabled,
              onRemove: () => {
                if (!removeDisabled) props.onRemove(file);
              },
            })))
          : null,
        dragActive && !unavailable
          ? h('div', { className: 'rb-drop-target', 'aria-hidden': true },
            h(Glyph, { name: 'upload', size: 22 }),
            h('span', null, tr('dropRelease')))
          : null);
    }

    function RecordCard(props) {
      const entry = props.entry;
      const undone = entry.status === 'undone';
      if (props.editing) {
        return h('article', { className: 'rb-record is-editing' }, props.editor);
      }
      const modified = !undone && entry.updatedAt && entry.updatedAt !== entry.createdAt;
      return h('article', { className: `rb-record${undone ? ' is-undone' : ''}` },
        h('header', { className: 'rb-record-head' },
          h('div', { className: 'rb-record-heading' },
            h('span', { className: 'rb-record-time' },
              undone
                ? tr('undoneAt', { time: formatDateTime(entry.undoneAt || entry.updatedAt) })
                : modified
                  ? tr('modifiedAt', { time: formatDateTime(entry.updatedAt) })
                  : tr('recordedAt', { time: formatDateTime(entry.createdAt) })),
            h('span', { className: 'rb-record-month' }, tr('entryMonthLabel', { month: entry.month }))),
          h('span', { className: 'rb-amount' }, formatMoney(entry.amountCents))),
        h('p', { className: 'rb-record-text' }, entry.text),
        h('div', { className: 'rb-record-files' },
          h(FileGroup, {
            label: tr('invoicesLabel'),
            files: entry.invoices,
            emptyText: tr('noInvoices'),
          }),
          h(FileGroup, {
            label: tr('paymentsLabel'),
            files: entry.payments,
            emptyText: tr('noPayments'),
          })),
        h('footer', { className: 'rb-record-foot' },
          h('button', {
            type: 'button',
            className: 'rb-btn rb-btn-small',
            onClick: () => props.onCopy(entry),
          },
            h(Glyph, { name: 'copy', size: 14 }),
            tr('copyThis')),
          !undone && props.onEdit
            ? h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-small',
              onClick: () => props.onEdit(entry),
              disabled: props.editDisabled,
            },
              h(Glyph, { name: 'edit', size: 14 }),
              tr('editEntry'))
            : null,
          h('span', { className: 'rb-spacer' }),
          undone && props.onRestore
            ? h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-small rb-btn-success',
              onClick: () => props.onRestore(entry),
              disabled: props.busy,
            },
              h(Glyph, { name: 'restore', size: 14 }),
              props.busy ? tr('working') : tr('restoreEntry'))
            : null,
          !undone && props.onUndo
            ? h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-small rb-btn-danger',
              onClick: () => props.onUndo(entry),
              disabled: props.busy || props.actionsDisabled,
            },
              h(Glyph, { name: 'undo', size: 14 }),
              props.busy ? tr('working') : tr('undoEntry'))
            : null));
    }

    function deleteStoredFile(id) {
      if (!id) return;
      fetch(`${BASE}/files/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
        keepalive: true,
      }).catch(() => {});
    }

    function RecordEditor(props) {
      const entry = props.entry;
      const firstDraft = {
        text: entry.text || '',
        amountText: amountInputFromCents(entry.amountCents),
        month: entry.month,
        invoices: Array.isArray(entry.invoices) ? entry.invoices.slice() : [],
        payments: Array.isArray(entry.payments) ? entry.payments.slice() : [],
      };
      const [draft, setDraft] = useState(firstDraft);
      const [uploads, setUploads] = useState({ invoice: 0, payment: 0 });
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState('');
      const [pendingRemove, setPendingRemove] = useState(null);
      const draftRef = useRef(firstDraft);
      const newFileIdsRef = useRef(new Set());
      const originalFileIdsRef = useRef(new Set([
        ...(entry.invoices || []).map((file) => file.id),
        ...(entry.payments || []).map((file) => file.id),
      ]));
      const savedRef = useRef(false);
      const savingRef = useRef(false);
      const activeRef = useRef(true);
      const editorRef = useRef(null);

      useEffect(() => {
        activeRef.current = true;
        return () => {
          activeRef.current = false;
          if (savedRef.current || savingRef.current) return;
          for (const id of newFileIdsRef.current) deleteStoredFile(id);
        };
      }, []);

      useEffect(() => {
        if (editorRef.current) editorRef.current.focus();
      }, []);

      const anyUploading = uploads.invoice + uploads.payment;

      function applyDraft(next) {
        draftRef.current = next;
        setDraft(next);
      }

      function patchDraft(patch) {
        applyDraft({ ...draftRef.current, ...patch });
        setError('');
      }

      async function handleUploadFiles(kind, files) {
        if (saving || !files || !files.length) return;
        const listKey = kind === 'invoice' ? 'invoices' : 'payments';
        setError('');
        const existing = draftRef.current[listKey].length + (uploads[kind] || 0);
        const accepted = files.slice(0, Math.max(0, MAX_FILES_PER_KIND - existing));
        if (accepted.length < files.length) {
          setError(tr('errorTooManyFilesDropped', {
            added: accepted.length,
            skipped: files.length - accepted.length,
          }));
        }
        if (!accepted.length) return;
        setUploads((current) => ({ ...current, [kind]: current[kind] + accepted.length }));
        for (const file of accepted) {
          if (!activeRef.current) break;
          try {
            const uploaded = await uploadFile(kind, file);
            if (!activeRef.current) {
              deleteStoredFile(uploaded.id);
              return;
            }
            newFileIdsRef.current.add(uploaded.id);
            const current = draftRef.current;
            applyDraft({ ...current, [listKey]: [...current[listKey], uploaded] });
          } catch (uploadError) {
            if (activeRef.current) setError(`${file.name || 'file'}：${uiError(uploadError)}`);
          } finally {
            setUploads((current) => ({
              ...current,
              [kind]: Math.max(0, current[kind] - 1),
            }));
          }
        }
      }

      function requestRemove(kind, file) {
        if (saving || anyUploading > 0) return;
        setPendingRemove({ kind, file });
        setError('');
      }

      function confirmRemove() {
        if (!pendingRemove || saving) return;
        const { kind, file } = pendingRemove;
        const listKey = kind === 'invoice' ? 'invoices' : 'payments';
        const current = draftRef.current;
        applyDraft({
          ...current,
          [listKey]: current[listKey].filter((item) => item.id !== file.id),
        });
        setPendingRemove(null);
        setError('');
      }

      function cancelRemove() {
        setPendingRemove(null);
      }

      async function handleSave(event) {
        if (event) event.preventDefault();
        if (saving) return;
        if (pendingRemove) return;
        if (anyUploading > 0) {
          setError(tr('formErrorUploading'));
          return;
        }
        const current = draftRef.current;
        if (!current.text.trim()) {
          setError(tr('formErrorEmptyText'));
          return;
        }
        if (!validAmountText(current.amountText)) {
          setError(tr('formErrorAmount'));
          return;
        }
        if (!current.month) {
          setError(tr('formErrorMonth'));
          return;
        }
        setError('');
        setSaving(true);
        savingRef.current = true;
        try {
          const response = await api('POST', `/entries/${encodeURIComponent(entry.id)}/update`, {
            text: current.text,
            amount: current.amountText,
            month: current.month,
            invoiceIds: current.invoices.map((file) => file.id),
            paymentIds: current.payments.map((file) => file.id),
          });
          savedRef.current = true;
          const kept = new Set([
            ...current.invoices,
            ...current.payments,
          ].map((file) => file.id));
          for (const id of [...originalFileIdsRef.current, ...newFileIdsRef.current]) {
            if (!kept.has(id)) deleteStoredFile(id);
          }
          props.onSaved(response.entry, response.state);
        } catch (saveError) {
          if (!activeRef.current) {
            for (const id of newFileIdsRef.current) deleteStoredFile(id);
            return;
          }
          setError(uiError(saveError));
        } finally {
          setSaving(false);
          savingRef.current = false;
        }
      }

      function handleCancel() {
        if (saving) return;
        props.onCancel();
      }

      const missing = [];
      if (!draft.invoices.length) missing.push(tr('noInvoices'));
      if (!draft.payments.length) missing.push(tr('noPayments'));
      const attachmentWarning = missing.length
        ? `${missing.join('；')}。${tr('missingAttachmentsHintEdit')}`
        : '';

      return h('form', {
        ref: editorRef,
        tabIndex: -1,
        className: 'rb-editor',
        'aria-labelledby': 'rb-edit-title',
        onSubmit: (event) => void handleSave(event),
      },
        h('div', { className: 'rb-section-head' },
          h('div', null,
            h('h2', { className: 'rb-section-title', id: 'rb-edit-title' }, tr('editTitle')),
            h('p', { className: 'rb-hint' }, tr('editHint')))),
        h('div', { className: 'rb-field' },
          h('label', { className: 'rb-label', htmlFor: 'rb-edit-text' }, tr('textLabel')),
          h('textarea', {
            id: 'rb-edit-text',
            className: 'rb-textarea',
            value: draft.text,
            rows: 4,
            maxLength: 8000,
            placeholder: tr('textPlaceholder'),
            'aria-label': tr('textLabel'),
            disabled: saving,
            onChange: (event) => patchDraft({ text: event.target.value }),
          })),
        h('div', { className: 'rb-field-grid' },
          h('div', { className: 'rb-field' },
            h('label', { className: 'rb-label', htmlFor: 'rb-edit-amount' }, tr('amountLabel')),
            h('input', {
              id: 'rb-edit-amount',
              className: 'rb-input',
              type: 'text',
              inputMode: 'decimal',
              autoComplete: 'off',
              value: draft.amountText,
              placeholder: tr('amountPlaceholder'),
              'aria-label': tr('amountLabel'),
              disabled: saving,
              onChange: (event) => patchDraft({ amountText: event.target.value }),
            })),
          h('div', { className: 'rb-field' },
            h('label', { className: 'rb-label', htmlFor: 'rb-edit-month' }, tr('monthFieldLabel')),
            h('input', {
              id: 'rb-edit-month',
              className: 'rb-input',
              type: 'month',
              value: draft.month,
              'aria-label': tr('monthFieldLabel'),
              disabled: saving,
              onChange: (event) => patchDraft({ month: event.target.value }),
            }))),
        h('div', { className: 'rb-upload-grid' },
          h(UploadBox, {
            kind: 'invoice',
            files: draft.invoices,
            uploading: uploads.invoice,
            disabled: saving,
            actionsDisabled: anyUploading > 0,
            onFiles: (files) => void handleUploadFiles('invoice', files),
            onRemove: (file) => requestRemove('invoice', file),
          }),
          h(UploadBox, {
            kind: 'payment',
            files: draft.payments,
            uploading: uploads.payment,
            disabled: saving,
            actionsDisabled: anyUploading > 0,
            onFiles: (files) => void handleUploadFiles('payment', files),
            onRemove: (file) => requestRemove('payment', file),
          })),
        error
          ? h('div', { className: 'rb-form-error', role: 'alert' },
            h(Glyph, { name: 'warning', size: 15 }),
            h('span', null, error))
          : null,
        attachmentWarning
          ? h('div', {
            className: 'rb-form-warn',
            role: 'status',
            'aria-live': 'polite',
          },
            h(Glyph, { name: 'warning', size: 15 }),
            h('span', null, attachmentWarning))
          : null,
        pendingRemove
          ? h('div', { className: 'rb-confirm', role: 'alert' },
            h('span', { className: 'rb-confirm-text' },
              tr('removeFileConfirm', { name: pendingRemove.file.name })),
            h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-small',
              disabled: saving || anyUploading > 0,
              onClick: cancelRemove,
            }, tr('cancelRemove')),
            h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-small rb-btn-danger',
              disabled: saving || anyUploading > 0,
              onClick: confirmRemove,
            }, tr('fileRemove')))
          : null,
        h('div', { className: 'rb-form-foot' },
          h('button', {
            type: 'button',
            className: 'rb-btn',
            disabled: saving,
            onClick: handleCancel,
          }, tr('cancelEdit')),
          h('span', { className: 'rb-spacer' }),
          h('button', {
            type: 'submit',
            className: 'rb-btn rb-btn-primary',
            disabled: saving || anyUploading > 0 || pendingRemove !== null,
          },
            saving ? h('span', { className: 'rb-spinner' }) : h(Glyph, { name: 'check', size: 14 }),
            saving ? tr('savingEntry') : tr('saveChanges'))));
    }

    function SidebarIcon(props) {
      const size = props && typeof props.size === 'number' ? props.size : 20;
      const color = props && props.active
        ? 'var(--dsw-alias-brand-primary)'
        : 'currentColor';
      return h('span', {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: size,
          height: size,
          color,
        },
      }, h(ReceiptMark, { size }));
    }

    function Panel() {
      const [booting, setBooting] = useState(true);
      const [bootError, setBootError] = useState('');
      const [snap, setSnap] = useState(null);
      const [tab, setTab] = useState('archive');
      const [month, setMonth] = useState(() => currentMonthString());
      const [draft, setDraft] = useState(() => emptyDraftClient(currentMonthString()));
      const [draftLoaded, setDraftLoaded] = useState(false);
      const [draftSavedAt, setDraftSavedAt] = useState(null);
      const [draftSaving, setDraftSaving] = useState(false);
      const [draftError, setDraftError] = useState('');
      const [savingEntry, setSavingEntry] = useState(false);
      const [uploads, setUploads] = useState({ invoice: 0, payment: 0 });
      const [formError, setFormError] = useState('');
      const [notice, setNotice] = useState(null);
      const [busyId, setBusyId] = useState(null);
      const [editingId, setEditingId] = useState(null);
      const [retrievalView, setRetrievalView] = useState(null);
      const [retrievalLoading, setRetrievalLoading] = useState(false);
      const [marking, setMarking] = useState(false);

      const draftRef = useRef(emptyDraftClient(currentMonthString()));
      const autosaveBlockedRef = useRef(false);
      const draftQueueRef = useRef(Promise.resolve());
      const draftSeqRef = useRef(0);
      const draftPendingRef = useRef(0);
      const draftTimerRef = useRef(null);
      const bodyRef = useRef(null);

      const entries = snap ? snap.entries : [];
      const activeEntries = useMemo(
        () => entries.filter((entry) => entry.status === 'active'),
        [entries]);
      const undoneEntries = useMemo(
        () => entries.filter((entry) => entry.status === 'undone').sort(byUndoneNewest),
        [entries]);
      const thisMonth = snap && snap.currentMonth ? snap.currentMonth : currentMonthString();
      const monthCounts = useMemo(() => {
        const counts = new Map();
        for (const entry of activeEntries) {
          counts.set(entry.month, (counts.get(entry.month) || 0) + 1);
        }
        return counts;
      }, [activeEntries]);
      const monthOptions = useMemo(() => {
        const set = new Set([thisMonth]);
        for (const entry of entries) if (entry.month) set.add(entry.month);
        if (month) set.add(month);
        return Array.from(set).filter(Boolean).sort().reverse();
      }, [entries, thisMonth, month]);
      const monthEntries = useMemo(
        () => activeEntries.filter((entry) => entry.month === month).sort(byNewest),
        [activeEntries, month]);
      const monthTotalCents = useMemo(
        () => monthEntries.reduce((sum, entry) => sum + (entry.amountCents || 0), 0),
        [monthEntries]);
      const lastMarkedAt = snap && snap.retrieval ? snap.retrieval.lastMarkedAt : null;
      const newCount = useMemo(() => {
        if (!lastMarkedAt) return activeEntries.length;
        const checkpoint = Date.parse(lastMarkedAt);
        return activeEntries.filter(
          (entry) => Date.parse(entry.updatedAt || entry.createdAt) > checkpoint,
        ).length;
      }, [activeEntries, lastMarkedAt]);
      const history = snap && snap.retrieval && Array.isArray(snap.retrieval.history)
        ? snap.retrieval.history.slice().reverse().slice(0, 5)
        : [];

      const applyDraft = useCallback((next) => {
        draftRef.current = next;
        setDraft(next);
      }, []);

      const saveDraftNow = useCallback((value) => {
        const seq = draftSeqRef.current + 1;
        draftSeqRef.current = seq;
        draftPendingRef.current += 1;
        setDraftSaving(true);
        const run = draftQueueRef.current
          .catch(() => {})
          .then(async () => {
            const response = await api('POST', '/draft', draftPayload(value));
            if (seq === draftSeqRef.current) {
              setDraftSavedAt(response.updatedAt || new Date().toISOString());
              setDraftError('');
            }
          })
          .catch((error) => {
            if (seq === draftSeqRef.current) setDraftError(uiError(error));
            throw error;
          })
          .finally(() => {
            draftPendingRef.current = Math.max(0, draftPendingRef.current - 1);
            if (draftPendingRef.current === 0) setDraftSaving(false);
          });
        draftQueueRef.current = run.catch(() => {});
        return run;
      }, []);

      const loadState = useCallback(async () => {
        setBooting(true);
        setBootError('');
        try {
          const response = await api('GET', '/state');
          const normalized = normalizeClientState(response.state);
          setSnap(normalized);
          const loadedDraft = draftFromWire(normalized.draft);
          draftRef.current = loadedDraft;
          setDraft(loadedDraft);
          setDraftSavedAt(loadedDraft.updatedAt || null);
          setDraftError('');
          setDraftLoaded(true);
          setMonth(normalized.currentMonth || currentMonthString());
          setNotice(draftHasContent(loadedDraft)
            ? { kind: 'info', text: tr('draftRestored') }
            : null);
        } catch (error) {
          setBootError(uiError(error));
        } finally {
          setBooting(false);
        }
      }, []);

      useEffect(() => {
        loadState();
      }, [loadState]);

      useEffect(() => {
        if (bodyRef.current) bodyRef.current.scrollTop = 0;
      }, [tab]);

      useEffect(() => {
        if (editingId && !activeEntries.some((entry) => entry.id === editingId)) {
          setEditingId(null);
        }
      }, [editingId, activeEntries]);

      useEffect(() => {
        if (editingId && !monthEntries.some((entry) => entry.id === editingId)) {
          setEditingId(null);
        }
      }, [editingId, monthEntries]);

      useEffect(() => {
        if (!notice) return undefined;
        const timeout = notice.action ? 15000 : notice.kind === 'error' ? 10000 : 6000;
        const timer = setTimeout(() => {
          setNotice((current) => (current === notice ? null : current));
        }, timeout);
        return () => clearTimeout(timer);
      }, [notice]);

      useEffect(() => {
        if (!draftLoaded || autosaveBlockedRef.current) return undefined;
        const value = draft;
        draftTimerRef.current = setTimeout(() => {
          draftTimerRef.current = null;
          if (autosaveBlockedRef.current) return;
          saveDraftNow(value).catch(() => {});
        }, 500);
        return () => {
          if (draftTimerRef.current !== null) {
            clearTimeout(draftTimerRef.current);
            draftTimerRef.current = null;
          }
        };
      }, [draft, draftLoaded, saveDraftNow]);

      useEffect(() => {
        if (!draftLoaded) return undefined;
        const flush = () => {
          if (autosaveBlockedRef.current) return;
          try {
            fetch(`${BASE}/draft`, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(draftPayload(draftRef.current)),
              keepalive: true,
            });
          } catch {
            // The normal autosave remains the source of truth while this page lives.
          }
        };
        window.addEventListener('pagehide', flush);
        return () => window.removeEventListener('pagehide', flush);
      }, [draftLoaded]);

      useEffect(() => {
        if (!draftLoaded) return undefined;
        return () => {
          if (autosaveBlockedRef.current) return;
          try {
            fetch(`${BASE}/draft`, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(draftPayload(draftRef.current)),
              keepalive: true,
            });
          } catch {
            // Closing the panel must not discard the latest local keystrokes.
          }
        };
      }, [draftLoaded]);

      const anyUploading = uploads.invoice + uploads.payment;

      function patchDraft(patch) {
        applyDraft({ ...draftRef.current, ...patch });
        setFormError('');
      }

      async function handleUploadFiles(kind, files) {
        if (savingEntry || editingId !== null || !files || !files.length) return;
        const listKey = kind === 'invoice' ? 'invoices' : 'payments';
        setFormError('');
        const existing = draftRef.current[listKey].length + (uploads[kind] || 0);
        const accepted = files.slice(0, Math.max(0, MAX_FILES_PER_KIND - existing));
        if (accepted.length < files.length) {
          setFormError(tr('errorTooManyFilesDropped', {
            added: accepted.length,
            skipped: files.length - accepted.length,
          }));
        }
        if (!accepted.length) return;
        setUploads((current) => ({ ...current, [kind]: current[kind] + accepted.length }));
        for (const file of accepted) {
          try {
            const uploaded = await uploadFile(kind, file);
            const current = draftRef.current;
            applyDraft({ ...current, [listKey]: [...current[listKey], uploaded] });
          } catch (error) {
            setFormError(`${file.name || 'file'}：${uiError(error)}`);
          } finally {
            setUploads((current) => ({
              ...current,
              [kind]: Math.max(0, current[kind] - 1),
            }));
          }
        }
      }

      async function handleRemoveFile(kind, file) {
        if (savingEntry || editingId !== null || anyUploading > 0) return;
        const listKey = kind === 'invoice' ? 'invoices' : 'payments';
        const current = draftRef.current;
        const next = {
          ...current,
          [listKey]: current[listKey].filter((item) => item.id !== file.id),
        };
        applyDraft(next);
        setFormError('');
        try {
          await saveDraftNow(next);
        } catch (error) {
          setFormError(uiError(error));
          return;
        }
        try {
          await api('DELETE', `/files/${encodeURIComponent(file.id)}`);
        } catch (error) {
          if (!error || error.code !== 'file-in-use') setFormError(uiError(error));
        }
      }

      async function handleCopyText(text) {
        try {
          await copyToClipboard(text);
          setNotice({ kind: 'success', text: tr('copied') });
        } catch {
          setNotice({ kind: 'error', text: tr('copyFailed') });
        }
      }

      function handleCopyEntry(entry) {
        void handleCopyText(copyEntryText(entry));
      }

      function handleCopyMonth() {
        if (!monthEntries.length) return;
        void handleCopyText(copyMonthlyText(monthEntries.slice().sort(byOldest), month));
      }

      function handleCopyRetrieval() {
        if (!retrievalView || !retrievalView.entries.length) return;
        void handleCopyText(copyRetrievalText({
          ...retrievalView,
          entries: retrievalView.entries.slice().sort(byOldest),
        }));
      }

      function handleStartEdit(entry) {
        if (!entry || editingId || busyId === entry.id) return;
        setNotice(null);
        setTab('archive');
        setEditingId(entry.id);
      }

      function handleEditCancel() {
        setEditingId(null);
      }

      function handleEditSaved(entry, state) {
        setSnap(normalizeClientState(state));
        setEditingId(null);
        if (entry && entry.month) setMonth(entry.month);
        setNotice({ kind: 'success', text: tr('entryUpdated') });
      }

      async function handleSaveEntry(event) {
        if (event) event.preventDefault();
        if (savingEntry) return;
        if (editingId !== null) {
          setFormError(tr('finishEditFirst'));
          return;
        }
        if (anyUploading > 0) {
          setFormError(tr('formErrorUploading'));
          return;
        }
        const submitted = draftRef.current;
        if (!submitted.text.trim()) {
          setFormError(tr('formErrorEmptyText'));
          return;
        }
        if (!validAmountText(submitted.amountText)) {
          setFormError(tr('formErrorAmount'));
          return;
        }
        if (!submitted.month) {
          setFormError(tr('formErrorMonth'));
          return;
        }
        setFormError('');
        setSavingEntry(true);
        if (draftTimerRef.current !== null) {
          clearTimeout(draftTimerRef.current);
          draftTimerRef.current = null;
        }
        autosaveBlockedRef.current = true;
        let resetDraft = false;
        try {
          await draftQueueRef.current;
          const response = await api('POST', '/entries', {
            text: submitted.text,
            amount: submitted.amountText,
            month: submitted.month,
            invoiceIds: submitted.invoices.map((file) => file.id),
            paymentIds: submitted.payments.map((file) => file.id),
          });
          setSnap(normalizeClientState(response.state));
          setMonth(submitted.month);
          if (sameDraft(draftRef.current, submitted)) {
            applyDraft(emptyDraftClient(submitted.month));
            setDraftSavedAt(null);
            setDraftError('');
            resetDraft = true;
          }
          const savedEntry = response.entry;
          setNotice({
            kind: 'success',
            text: tr('entrySaved'),
            action: savedEntry
              ? {
                label: tr('undoEntry'),
                onClick: () => {
                  setNotice(null);
                  handleUndo(savedEntry);
                },
              }
              : undefined,
          });
        } catch (error) {
          setFormError(uiError(error));
        } finally {
          setSavingEntry(false);
          autosaveBlockedRef.current = false;
          if (!resetDraft) {
            saveDraftNow(draftRef.current).catch(() => {});
          }
        }
      }

      function handleRestore(entry) {
        if (!entry || busyId || editingId !== null) return;
        setBusyId(entry.id);
        setNotice(null);
        (async () => {
          try {
            const response = await api('POST', `/entries/${encodeURIComponent(entry.id)}/restore`);
            setSnap(normalizeClientState(response.state));
            setNotice({
              kind: 'success',
              text: tr('restoreDone'),
              action: {
                label: tr('viewEntry'),
                onClick: () => {
                  setMonth(entry.month);
                  setTab('archive');
                  setNotice(null);
                },
              },
            });
          } catch (error) {
            setNotice({ kind: 'error', text: uiError(error) });
          } finally {
            setBusyId(null);
          }
        })();
      }

      function handleUndo(entry) {
        if (!entry || busyId || editingId !== null) return;
        setBusyId(entry.id);
        setNotice(null);
        (async () => {
          try {
            const response = await api('POST', `/entries/${encodeURIComponent(entry.id)}/undo`);
            setSnap(normalizeClientState(response.state));
            setNotice({
              kind: 'success',
              text: tr('undoDone'),
              action: {
                label: tr('undoAction'),
                onClick: () => handleRestore(entry),
              },
            });
          } catch (error) {
            setNotice({ kind: 'error', text: uiError(error) });
          } finally {
            setBusyId(null);
          }
        })();
      }

      async function loadRetrieval() {
        if (retrievalLoading) return;
        setRetrievalLoading(true);
        try {
          const response = await api('GET', '/retrieval');
          setRetrievalView({
            since: response.since || null,
            asOf: response.asOf,
            entries: Array.isArray(response.entries) ? response.entries : [],
            totalCents: response.totalCents || 0,
            marked: false,
          });
        } catch (error) {
          setRetrievalView(null);
          setNotice({ kind: 'error', text: uiError(error) });
        } finally {
          setRetrievalLoading(false);
        }
      }

      function openRetrieval() {
        if (editingId !== null) return;
        setTab('retrieve');
        void loadRetrieval();
      }

      function handleTab(nextTab) {
        if (editingId !== null && nextTab !== 'archive') return;
        setTab(nextTab);
        if (nextTab === 'retrieve' && !retrievalLoading) {
          void loadRetrieval();
        }
      }

      function handleTabKeyDown(event, id) {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const order = TAB_IDS;
        const current = order.indexOf(id);
        let next = current;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = order.length - 1;
        else if (event.key === 'ArrowRight') next = (current + 1) % order.length;
        else next = (current - 1 + order.length) % order.length;
        const nextId = order[next];
        handleTab(nextId);
        const nextTab = document.getElementById(`rb-tab-${nextId}`);
        if (nextTab) nextTab.focus();
      }

      async function handleMarkRetrieval() {
        if (!retrievalView || retrievalView.marked || marking || retrievalLoading) return;
        setMarking(true);
        try {
          const response = await api('POST', '/retrieval/mark', { asOf: retrievalView.asOf });
          setSnap(normalizeClientState(response.state));
          setRetrievalView((current) => (current ? { ...current, marked: true } : current));
          setNotice({
            kind: 'success',
            text: response.alreadyMarked ? tr('markNoop') : tr('markSaved'),
          });
        } catch (error) {
          setNotice({ kind: 'error', text: uiError(error) });
        } finally {
          setMarking(false);
        }
      }

      function renderDraftStatus() {
        if (draftError) {
          return h('span', {
            className: 'rb-draft is-error',
            title: draftError,
            role: 'alert',
          },
            h(Glyph, { name: 'warning', size: 14 }),
            draftError);
        }
        if (!draftHasContent(draft)) return null;
        if (draftSaving) {
          return h('span', {
            className: 'rb-draft',
            role: 'status',
            'aria-live': 'polite',
          },
            h('span', { className: 'rb-spinner' }),
            tr('draftSaving'));
        }
        if (draftSavedAt) {
          return h('span', {
            className: 'rb-draft',
            role: 'status',
            'aria-live': 'polite',
          },
            h(Glyph, { name: 'check', size: 14 }),
            tr('draftSavedAt', { time: formatDateTime(draftSavedAt, true) }));
        }
        return null;
      }

      function handleRootDragOver(event) {
        if (!isFileDrag(event)) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
      }

      function handleRootDrop(event) {
        if (!isFileDrag(event)) return;
        event.preventDefault();
      }

      function renderForm() {
        const missing = [];
        if (!draft.invoices.length) missing.push(tr('noInvoices'));
        if (!draft.payments.length) missing.push(tr('noPayments'));
        const formStarted = Boolean(
          draft.text.trim() ||
          draft.amountText.trim() ||
          draft.invoices.length ||
          draft.payments.length);
        const attachmentWarning = formStarted && missing.length
          ? `${missing.join('；')}。${tr('missingAttachmentsHint')}`
          : '';
        return h('form', {
          className: 'rb-card rb-form',
          'aria-labelledby': 'rb-new-entry-title',
          onSubmit: (event) => void handleSaveEntry(event),
        },
          h('div', { className: 'rb-section-head' },
            h('div', null,
              h('h2', { className: 'rb-section-title', id: 'rb-new-entry-title' }, tr('formTitle')),
              h('p', { className: 'rb-hint' }, tr('formHint')))),
          h('div', { className: 'rb-field' },
            h('label', { className: 'rb-label', htmlFor: 'rb-entry-text' }, tr('textLabel')),
            h('textarea', {
              id: 'rb-entry-text',
              className: 'rb-textarea',
              value: draft.text,
              rows: 4,
              maxLength: 8000,
              placeholder: tr('textPlaceholder'),
              'aria-label': tr('textLabel'),
              onChange: (event) => patchDraft({ text: event.target.value }),
            })),
          h('div', { className: 'rb-field-grid' },
            h('div', { className: 'rb-field' },
              h('label', { className: 'rb-label', htmlFor: 'rb-entry-amount' }, tr('amountLabel')),
              h('input', {
                id: 'rb-entry-amount',
                className: 'rb-input',
                type: 'text',
                inputMode: 'decimal',
                autoComplete: 'off',
                value: draft.amountText,
                placeholder: tr('amountPlaceholder'),
                'aria-label': tr('amountLabel'),
                onChange: (event) => patchDraft({ amountText: event.target.value }),
              })),
            h('div', { className: 'rb-field' },
              h('label', { className: 'rb-label', htmlFor: 'rb-entry-month' }, tr('monthFieldLabel')),
              h('input', {
                id: 'rb-entry-month',
                className: 'rb-input',
                type: 'month',
                value: draft.month,
                'aria-label': tr('monthFieldLabel'),
                onChange: (event) => patchDraft({ month: event.target.value }),
              }))),
          h('div', { className: 'rb-upload-grid' },
            h(UploadBox, {
              kind: 'invoice',
              files: draft.invoices,
              uploading: uploads.invoice,
              disabled: savingEntry || editingId !== null,
              actionsDisabled: anyUploading > 0,
              onFiles: (files) => void handleUploadFiles('invoice', files),
              onRemove: (file) => void handleRemoveFile('invoice', file),
            }),
            h(UploadBox, {
              kind: 'payment',
              files: draft.payments,
              uploading: uploads.payment,
              disabled: savingEntry || editingId !== null,
              actionsDisabled: anyUploading > 0,
              onFiles: (files) => void handleUploadFiles('payment', files),
              onRemove: (file) => void handleRemoveFile('payment', file),
            })),
          formError
            ? h('div', { className: 'rb-form-error', role: 'alert' },
              h(Glyph, { name: 'warning', size: 15 }),
              h('span', null, formError))
            : null,
          attachmentWarning
            ? h('div', {
              className: 'rb-form-warn',
              role: 'status',
              'aria-live': 'polite',
            },
              h(Glyph, { name: 'warning', size: 15 }),
              h('span', null, attachmentWarning))
            : null,
          h('div', { className: 'rb-form-foot' },
            renderDraftStatus(),
            h('button', {
              type: 'submit',
              className: 'rb-btn rb-btn-primary',
              disabled: savingEntry || anyUploading > 0 || editingId !== null,
              title: editingId !== null ? tr('finishEditFirst') : undefined,
            },
              savingEntry ? h('span', { className: 'rb-spinner' }) : h(Glyph, { name: 'check', size: 14 }),
              savingEntry ? tr('savingEntry') : tr('saveEntry'))));
      }

      function renderArchive() {
        return h(React.Fragment, null,
          renderForm(),
          h('div', { className: 'rb-month-bar' },
            h('h2', { className: 'rb-month-heading' }, tr('monthlyTitle')),
            h('select', {
              className: 'rb-select',
              value: month,
              disabled: editingId !== null,
              'aria-label': tr('viewMonth'),
              onChange: (event) => setMonth(event.target.value || thisMonth),
            }, monthOptions.map((item) => h('option', { key: item, value: item },
              tr(item === thisMonth ? 'monthOptionCurrent' : 'monthOption', {
                month: item,
                count: monthCounts.get(item) || 0,
              })))),
            h('span', { className: 'rb-month-facts' },
              tr('monthSummary', { month, count: monthEntries.length }),
              h('span', null, '·'),
              tr('monthTotal', { amount: formatMoney(monthTotalCents) })),
            h('span', { className: 'rb-spacer' }),
            h('button', {
              type: 'button',
              className: 'rb-btn',
              disabled: monthEntries.length === 0 || editingId !== null,
              onClick: handleCopyMonth,
            },
              h(Glyph, { name: 'copy', size: 14 }),
              tr('copyMonth'))),
          monthEntries.length
            ? h('div', { className: 'rb-record-list' },
              monthEntries.map((entry) => h(RecordCard, {
                key: entry.id,
                entry,
                onCopy: handleCopyEntry,
                onUndo: handleUndo,
                onEdit: handleStartEdit,
                actionsDisabled: editingId !== null,
                editDisabled: editingId !== null && editingId !== entry.id,
                editing: editingId === entry.id,
                editor: editingId === entry.id
                  ? h(RecordEditor, {
                    entry,
                    onSaved: handleEditSaved,
                    onCancel: handleEditCancel,
                  })
                  : null,
                busy: busyId === entry.id,
              })))
            : h(EmptyState, { title: tr('emptyMonth'), hint: tr('emptyMonthHint') }));
      }

      function renderHistory() {
        if (!history.length) {
          return h('section', { className: 'rb-history' },
            h('h3', { className: 'rb-history-title' }, tr('historyTitle')),
            h('span', { className: 'rb-hint' }, tr('historyEmpty')));
        }
        return h('section', { className: 'rb-history' },
          h('h3', { className: 'rb-history-title' }, tr('historyTitle')),
          history.map((item) => h('div', { className: 'rb-history-row', key: item.id },
            h('div', { className: 'rb-history-main' },
              tr('historyItem', {
                time: formatDateTime(item.asOf, true),
                count: item.count,
                amount: formatMoney(item.totalCents),
              })),
            h('div', { className: 'rb-history-sub' },
              tr('historySince', {
                time: item.since ? formatDateTime(item.since, true) : tr('historyFirst'),
              })))));
      }

      function renderRetrieveSummary() {
        const view = retrievalView;
        const count = view.entries.length;
        return h(React.Fragment, null,
          h('div', { className: 'rb-meta-grid' },
            h('div', { className: 'rb-meta-item' },
              h('span', { className: 'rb-meta-label' }, tr('retrieveSince')),
              h('span', { className: 'rb-meta-value' },
                view.since ? formatDateTime(view.since, true) : tr('retrieveSinceNever'))),
            h('div', { className: 'rb-meta-item' },
              h('span', { className: 'rb-meta-label' }, tr('retrieveAsOf')),
              h('span', { className: 'rb-meta-value' }, formatDateTime(view.asOf, true))),
            h('div', { className: 'rb-meta-item' },
              h('span', { className: 'rb-meta-label' }, tr('retrieveTotalLabel')),
              h('span', { className: 'rb-meta-value' }, formatMoney(view.totalCents)))),
          h('div', { className: 'rb-retrieve-toolbar' },
            h('span', { className: 'rb-total' }, tr('retrieveCount', { count })),
            h('button', {
              type: 'button',
              className: 'rb-btn',
              disabled: count === 0 || retrievalLoading,
              onClick: handleCopyRetrieval,
            },
              h(Glyph, { name: 'copy', size: 14 }),
              tr('copyRetrieve')),
            h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-primary',
              disabled: count === 0 || view.marked || marking || retrievalLoading,
              onClick: () => void handleMarkRetrieval(),
            },
              marking ? h('span', { className: 'rb-spinner' }) : h(Glyph, { name: 'check', size: 14 }),
              marking ? tr('marking') : view.marked ? tr('marked') : tr('markRetrieved'))),
          !view.marked && count > 0
            ? h('p', { className: 'rb-hint rb-mark-hint' }, tr('markHint'))
            : null,
          view.marked
            ? h('div', { className: 'rb-marked' },
              h(Glyph, { name: 'check', size: 15 }),
              tr('markedDetail'))
            : null);
      }

      function renderRetrieve() {
        const view = retrievalView;
        const sorted = view ? view.entries.slice().sort(byNewest) : [];
        return h(React.Fragment, null,
          h('section', { className: 'rb-card rb-retrieve-card' },
            h('div', { className: 'rb-section-head' },
              h('div', null,
                h('h2', { className: 'rb-section-title' }, tr('retrieveTitle')),
                h('p', { className: 'rb-hint' }, tr('retrieveHint'))),
              h('button', {
                type: 'button',
                className: 'rb-btn',
                disabled: retrievalLoading,
                onClick: () => void loadRetrieval(),
              },
                retrievalLoading ? h('span', { className: 'rb-spinner' }) : h(Glyph, { name: 'refresh', size: 14 }),
                retrievalLoading
                  ? tr('retrieving')
                  : tr(view ? 'retrieveAgain' : 'retrieveButton'))),
            view
              ? renderRetrieveSummary()
              : retrievalLoading
                ? h('div', { className: 'rb-inline-loading', role: 'status', 'aria-live': 'polite' },
                  h('span', { className: 'rb-spinner' }),
                  tr('retrieving'))
                : h(EmptyState, {
                  title: tr('retrieveNotLoaded'),
                  hint: tr('retrieveNotLoadedHint'),
                })),
          view
            ? view.entries.length > 0
              ? h('div', { className: 'rb-record-list' },
                sorted.map((entry) => h(RecordCard, {
                  key: entry.id,
                  entry,
                  onCopy: handleCopyEntry,
                })))
              : h(EmptyState, {
                title: tr(view.since ? 'emptyRetrieve' : 'emptyRetrieveFirst'),
                hint: tr('emptyRetrieveHint'),
              })
            : null,
          renderHistory());
      }

      function renderUndone() {
        return h(React.Fragment, null,
          h('div', { className: 'rb-month-bar' },
            h('h2', { className: 'rb-month-heading' }, tr('undoneTitle'))),
          undoneEntries.length
            ? h('div', { className: 'rb-record-list' },
              undoneEntries.map((entry) => h(RecordCard, {
                key: entry.id,
                entry,
                onCopy: handleCopyEntry,
                onRestore: handleRestore,
                busy: busyId === entry.id,
              })))
            : h(EmptyState, { title: tr('emptyUndone'), hint: tr('emptyUndoneHint') }));
      }

      if (booting) {
        return h('div', {
          className: 'rb-root',
          onDragOver: handleRootDragOver,
          onDrop: handleRootDrop,
        },
          h('div', { className: 'rb-center' },
            h('span', { className: 'rb-spinner' }),
            h('strong', { className: 'rb-empty-title' }, tr('loading')),
            h('span', { className: 'rb-empty-hint' }, tr('subtitle'))));
      }

      if (bootError) {
        return h('div', {
          className: 'rb-root',
          onDragOver: handleRootDragOver,
          onDrop: handleRootDrop,
        },
          h('div', { className: 'rb-center is-error' },
            h(ReceiptMark, { size: 38 }),
            h('strong', { className: 'rb-empty-title' }, tr('loadFailed')),
            h('span', { className: 'rb-empty-hint' }, bootError),
            h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-primary',
              onClick: () => void loadState(),
            }, tr('retry'))));
      }

      if (!snap) {
        return h('div', {
          className: 'rb-root',
          onDragOver: handleRootDragOver,
          onDrop: handleRootDrop,
        });
      }

      let newLabel;
      if (!lastMarkedAt) {
        newLabel = activeEntries.length
          ? tr('pendingFirstRetrieve', { count: activeEntries.length })
          : tr('pendingFirstRetrieveNone');
      } else if (newCount > 0) {
        newLabel = tr('newSinceLast', { count: newCount });
      } else {
        newLabel = tr('newSinceLastNone');
      }

      function renderTab(id, label, count) {
        return h('button', {
          type: 'button',
          role: 'tab',
          id: `rb-tab-${id}`,
          'aria-controls': `rb-panel-${id}`,
          'aria-selected': tab === id,
          tabIndex: tab === id ? 0 : -1,
          disabled: editingId !== null,
          title: editingId !== null ? tr('finishEditFirst') : undefined,
          className: `rb-tab${tab === id ? ' is-active' : ''}`,
          onClick: () => handleTab(id),
          onKeyDown: (event) => handleTabKeyDown(event, id),
        },
          h('span', null, label),
          count > 0 ? h('span', { className: 'rb-tab-count' }, count) : null);
      }

      const body = tab === 'retrieve' ? renderRetrieve() : tab === 'undone' ? renderUndone() : renderArchive();

      return h('div', {
        className: 'rb-root',
        onDragOver: handleRootDragOver,
        onDrop: handleRootDrop,
      },
        h('header', { className: 'rb-header' },
          h('div', { className: 'rb-headrow' },
            h('span', { className: 'rb-mark' }, h(ReceiptMark, { size: 22 })),
            h('div', { className: 'rb-headline' },
              h('h1', { className: 'rb-title' }, tr('title')),
              h('div', { className: 'rb-subtitle' }, tr('subtitle'))),
            h('span', { className: 'rb-spacer' }),
            h('span', { className: 'rb-new-indicator' }, newLabel),
            h('button', {
              type: 'button',
              className: 'rb-btn rb-btn-primary',
              disabled: retrievalLoading || editingId !== null,
              title: editingId !== null ? tr('finishEditFirst') : undefined,
              onClick: openRetrieval,
            },
              retrievalLoading ? h('span', { className: 'rb-spinner' }) : h(Glyph, { name: 'refresh', size: 14 }),
              retrievalLoading ? tr('retrieving') : tr('headerRetrieve'),
              newCount > 0 ? h('span', { className: 'rb-btn-badge' }, newCount) : null)),
          h('div', { className: 'rb-tabs', role: 'tablist' },
            renderTab('archive', tr('tabArchive'), activeEntries.length),
            renderTab('retrieve', tr('tabRetrieve'), newCount),
            renderTab('undone', tr('tabUndone'), undoneEntries.length))),
        h('div', { className: 'rb-body', ref: bodyRef },
          h('div', { className: 'rb-inner' },
            notice
              ? h(NoticeBar, {
                notice,
                actionsDisabled: editingId !== null,
                onClose: () => setNotice(null),
              })
              : null,
            h('div', {
              className: 'rb-tabpanel',
              id: `rb-panel-${tab}`,
              role: 'tabpanel',
              'aria-labelledby': `rb-tab-${tab}`,
            }, body))),
        h('footer', { className: 'rb-footer' },
          h('span', null, tr('storageNote')),
          h('code', { className: 'rb-path' }, snap.dataDir || '')));
    }

    function PanelRoot() {
      return h(React.Fragment, null,
        h('style', null, CSS),
        h(PanelBoundary, null, h(Panel)));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        translate = ctx.locale.bind(NS);

        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'reimbursement-organizer: locale');

        ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'reimbursement',
          order: 15,
          label: () => translate('navLabel'),
        }, SidebarIcon)), 'reimbursement-organizer: sidebar entry');

        ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'reimbursement',
          locale: NS,
        }, PanelRoot)), 'reimbursement-organizer: main panel');
      },
    };
  },
});
