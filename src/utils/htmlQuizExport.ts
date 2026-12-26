import { ShareQuizConfig, TopicData, TopicId } from '../types';

const SHARE_CONFIG_KEY = 'tinhoc3_teacher_share_v1';

export const DEFAULT_SHARE_CONFIG: ShareQuizConfig = {
  teacherName: '',
  teacherEmail: '',
  sheetWebhookUrl: '',
  note: '',
  shuffleQuestions: false,
  showAnswersAfterSubmit: true,
};

export function loadShareConfig(): ShareQuizConfig {
  try {
    const raw = window.localStorage.getItem(SHARE_CONFIG_KEY);
    if (!raw) return DEFAULT_SHARE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ShareQuizConfig>;
    return {
      teacherName: typeof parsed.teacherName === 'string' ? parsed.teacherName : '',
      teacherEmail: typeof parsed.teacherEmail === 'string' ? parsed.teacherEmail : '',
      sheetWebhookUrl: typeof parsed.sheetWebhookUrl === 'string' ? parsed.sheetWebhookUrl : '',
      note: typeof parsed.note === 'string' ? parsed.note : '',
      shuffleQuestions: Boolean(parsed.shuffleQuestions),
      showAnswersAfterSubmit: typeof parsed.showAnswersAfterSubmit === 'boolean' ? parsed.showAnswersAfterSubmit : true,
    };
  } catch {
    return DEFAULT_SHARE_CONFIG;
  }
}

export function saveShareConfig(cfg: ShareQuizConfig): void {
  try {
    window.localStorage.setItem(SHARE_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore private browsing or storage errors
  }
}

export function isValidHttpsUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(encoded: string): string | null {
  try {
    const pad = encoded.length % 4 === 0 ? '' : '='.repeat(4 - (encoded.length % 4));
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/') + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function buildShareableQuizUrl(topicId: TopicId, cfg: ShareQuizConfig): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();
  params.set('quiz', String(topicId));

  const compact: Record<string, string | boolean> = {};
  if (cfg.teacherName.trim()) compact.t = cfg.teacherName.trim();
  if (isValidEmail(cfg.teacherEmail)) compact.e = cfg.teacherEmail.trim();
  if (isValidHttpsUrl(cfg.sheetWebhookUrl)) compact.w = cfg.sheetWebhookUrl.trim();
  if (cfg.note.trim()) compact.n = cfg.note.trim();
  if (cfg.shuffleQuestions) compact.sh = true;
  if (!cfg.showAnswersAfterSubmit) compact.sa = false;

  if (Object.keys(compact).length > 0) {
    params.set('cfg', encodeBase64Url(JSON.stringify(compact)));
  }

  return `${base}?${params.toString()}`;
}

export function parseQuizUrlParams(): { topicId: TopicId; config: ShareQuizConfig } | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawQuiz = params.get('quiz');
    if (!rawQuiz) return null;
    const num = Number(rawQuiz);
    if (!Number.isInteger(num) || num < 1 || num > 6) return null;

    const config: ShareQuizConfig = { ...DEFAULT_SHARE_CONFIG };
    const rawCfg = params.get('cfg');
    if (rawCfg) {
      const decoded = decodeBase64Url(rawCfg);
      if (decoded) {
        const obj = JSON.parse(decoded) as Record<string, unknown>;
        if (typeof obj.t === 'string') config.teacherName = obj.t.slice(0, 80);
        if (typeof obj.e === 'string' && isValidEmail(obj.e)) config.teacherEmail = obj.e.slice(0, 120);
        if (typeof obj.w === 'string' && isValidHttpsUrl(obj.w)) config.sheetWebhookUrl = obj.w.slice(0, 300);
        if (typeof obj.n === 'string') config.note = obj.n.slice(0, 240);
        if (obj.sh === true) config.shuffleQuestions = true;
        if (obj.sa === false) config.showAnswersAfterSubmit = false;
      }
    }

    return { topicId: num as TopicId, config };
  } catch {
    return null;
  }
}

export const GOOGLE_APPS_SCRIPT_CODE = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Thời gian nộp',
      'Họ và tên',
      'Lớp',
      'Chủ đề',
      'Điểm (thang 10)',
      'Số câu đúng',
      'Tổng số câu',
      'Chi tiết bài làm'
    ]);
  }
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.submittedAt || new Date().toLocaleString('vi-VN'),
    data.studentName || '',
    data.studentClass || '',
    data.topicTitle || '',
    data.score10 || '',
    data.correctCount || 0,
    data.totalQuestions || 0,
    data.details || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeFileSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function generateStandaloneQuizHtml(topic: TopicData, cfg: ShareQuizConfig): string {
  const payload = {
    topicId: topic.id,
    topicCode: topic.code,
    topicTitle: topic.title,
    topicPages: topic.pages,
    accentHex: topic.accentHex,
    softBg: topic.softBg,
    borderHex: topic.borderHex,
    teacherName: cfg.teacherName.trim(),
    teacherEmail: isValidEmail(cfg.teacherEmail) ? cfg.teacherEmail.trim() : '',
    sheetWebhookUrl: isValidHttpsUrl(cfg.sheetWebhookUrl) ? cfg.sheetWebhookUrl.trim() : '',
    note: cfg.note.trim(),
    shuffleQuestions: cfg.shuffleQuestions,
    showAnswersAfterSubmit: cfg.showAnswersAfterSubmit,
    questions: topic.questions.map((q) => ({
      id: q.id,
      lessonRef: q.lessonRef,
      skillTag: q.skillTag,
      situation: q.situation,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    })),
  };

  // Prevent closing </script> injection inside embedded JSON
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  const pageTitle = escapeHtml(`Bài ôn tập ${topic.code}: ${topic.title} — Tin học 3`);

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${pageTitle}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 20px 14px 48px;
      font-family: "Segoe UI", Arial, Helvetica, sans-serif;
      background: #F4F7FA;
      color: #172B4D;
      line-height: 1.5;
    }
    .wrap { max-width: 780px; margin: 0 auto; }
    .card {
      background: #FFFFFF;
      border: 1px solid #DCE4EE;
      border-radius: 18px;
      padding: 22px;
      margin-bottom: 16px;
    }
    .kicker { font-size: 13px; font-weight: 600; color: ${escapeHtml(topic.accentHex)}; }
    h1 { margin: 4px 0 6px; font-size: 26px; line-height: 1.25; }
    .muted { color: #526480; font-size: 14px; margin: 0; }
    .note-box {
      margin-top: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      background: ${escapeHtml(topic.softBg)};
      border: 1px solid ${escapeHtml(topic.borderHex)};
      font-size: 14px;
    }
    .field-grid { display: grid; grid-template-columns: 1.6fr 0.8fr; gap: 12px; margin-top: 12px; }
    @media (max-width: 560px) { .field-grid { grid-template-columns: 1fr; } }
    label.field-label { display: block; font-size: 13px; font-weight: 700; margin-bottom: 5px; }
    input[type="text"] {
      width: 100%;
      padding: 11px 13px;
      font-size: 15px;
      border: 1.5px solid #CBD5E1;
      border-radius: 11px;
      color: #172B4D;
      background: #FFFFFF;
    }
    input[type="text"]:focus { outline: none; border-color: ${escapeHtml(topic.accentHex)}; }
    .progress-bar {
      height: 8px;
      border-radius: 999px;
      background: #E2E8F0;
      overflow: hidden;
      margin-top: 10px;
    }
    .progress-fill {
      height: 100%;
      width: 0%;
      background: ${escapeHtml(topic.accentHex)};
      transition: width 220ms ease;
    }
    .q-meta { font-size: 12px; font-weight: 700; color: #526480; margin-bottom: 8px; }
    .situation {
      background: #F4F7FA;
      border: 1px solid #DCE4EE;
      border-radius: 12px;
      padding: 11px 13px;
      font-size: 14px;
      margin-bottom: 12px;
    }
    .q-title { font-size: 17px; font-weight: 700; margin: 0 0 12px; }
    .opt-list { display: grid; gap: 9px; }
    .opt {
      display: flex;
      align-items: center;
      gap: 11px;
      width: 100%;
      padding: 11px 13px;
      border-radius: 12px;
      border: 1.5px solid #DCE4EE;
      background: #FFFFFF;
      text-align: left;
      cursor: pointer;
      font-size: 15px;
      color: #172B4D;
      transition: border-color 140ms, background 140ms;
    }
    .opt:hover { background: #F8FAFC; border-color: ${escapeHtml(topic.accentHex)}; }
    .opt.selected {
      background: ${escapeHtml(topic.softBg)};
      border-color: ${escapeHtml(topic.accentHex)};
      font-weight: 600;
    }
    .opt.correct { background: #ECFDF5; border-color: #059669; color: #064E3B; font-weight: 600; }
    .opt.wrong { background: #FEF2F2; border-color: #DC2626; color: #7F1D1D; }
    .letter {
      width: 30px; height: 30px; border-radius: 8px;
      display: inline-flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 13px; flex-shrink: 0;
      background: #F1F5F9; border: 1px solid #CBD5E1; color: #172B4D;
    }
    .opt.selected .letter { background: ${escapeHtml(topic.accentHex)}; border-color: ${escapeHtml(topic.accentHex)}; color: #FFFFFF; }
    .opt.correct .letter { background: #059669; border-color: #059669; color: #FFFFFF; }
    .opt.wrong .letter { background: #DC2626; border-color: #DC2626; color: #FFFFFF; }
    .explain {
      margin-top: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 13.5px;
      background: #F8FAFC;
      border: 1px solid #DCE4EE;
    }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 22px; border-radius: 12px; font-size: 15px; font-weight: 700;
      border: 1px solid transparent; cursor: pointer; text-decoration: none;
    }
    .btn-primary { background: ${escapeHtml(topic.accentHex)}; color: #FFFFFF; }
    .btn-primary:hover { opacity: 0.92; }
    .btn-outline { background: #FFFFFF; color: #172B4D; border-color: #CBD5E1; }
    .btn-outline:hover { background: #F4F7FA; }
    .btn-green { background: #059669; color: #FFFFFF; }
    .alert {
      padding: 12px 14px; border-radius: 12px; font-size: 14px; font-weight: 600;
      background: #FFFBEB; border: 1px solid #FCD34D; color: #78350F; margin-bottom: 14px;
    }
    .status-ok {
      padding: 12px 14px; border-radius: 12px; font-size: 14px; font-weight: 600;
      background: #ECFDF5; border: 1px solid #6EE7B7; color: #065F46; margin-top: 12px;
    }
    .status-warn {
      padding: 12px 14px; border-radius: 12px; font-size: 14px;
      background: #FFFBEB; border: 1px solid #FCD34D; color: #78350F; margin-top: 12px;
    }
    .score-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 16px 0; }
    @media (max-width: 480px) { .score-grid { grid-template-columns: 1fr; } }
    .score-box {
      padding: 14px; border-radius: 12px; background: #F4F7FA; border: 1px solid #DCE4EE; text-align: center;
    }
    .score-val { font-size: 26px; font-weight: 800; color: ${escapeHtml(topic.accentHex)}; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
    .hidden { display: none; }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .no-print { display: none !important; }
      .card { border-color: #CBD5E1; break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="kicker">Tin học 3 · Kết nối tri thức · ${escapeHtml(topic.code)} (${escapeHtml(topic.pages)})</div>
      <h1>${escapeHtml(topic.title)}</h1>
      <p class="muted" id="subtitleText"></p>
      <div class="note-box hidden" id="teacherNoteBox"></div>
    </div>

    <div class="card" id="studentInfoCard">
      <div style="font-weight:700;font-size:15px;">Thông tin học sinh</div>
      <div class="field-grid">
        <div>
          <label class="field-label" for="studentName">Họ và tên học sinh *</label>
          <input id="studentName" type="text" maxlength="80" placeholder="Ví dụ: Nguyễn Minh An" />
        </div>
        <div>
          <label class="field-label" for="studentClass">Lớp *</label>
          <input id="studentClass" type="text" maxlength="20" placeholder="Ví dụ: 3A" />
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;color:#526480;margin-top:12px;">
        <span id="answeredLabel">Đã làm 0 câu</span>
        <span id="totalLabel"></span>
      </div>
      <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
    </div>

    <div class="card hidden" id="resultCard"></div>
    <div id="validationBox" class="alert hidden"></div>
    <div id="questionsContainer"></div>

    <div class="card no-print" id="submitBar" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
      <span class="muted" id="submitHint">Hãy nhập đầy đủ Họ tên, Lớp và chọn đáp án trước khi nộp bài.</span>
      <button type="button" class="btn btn-primary" id="submitBtn">Nộp bài</button>
    </div>
  </div>

  <script>
    (function () {
      var DATA = ${safeJson};
      var LETTERS = ['A', 'B', 'C', 'D'];
      var questions = DATA.questions.slice();
      if (DATA.shuffleQuestions) {
        for (var i = questions.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = questions[i]; questions[i] = questions[j]; questions[j] = tmp;
        }
      }

      var answers = {};
      var submitted = false;

      var subtitleEl = document.getElementById('subtitleText');
      subtitleEl.textContent = 'Tổng cộng ' + questions.length + ' câu trắc nghiệm ôn tập' + (DATA.teacherName ? ' · Giáo viên: ' + DATA.teacherName : '');

      if (DATA.note) {
        var noteBox = document.getElementById('teacherNoteBox');
        noteBox.textContent = 'Lời dặn của giáo viên: ' + DATA.note;
        noteBox.classList.remove('hidden');
      }

      document.getElementById('totalLabel').textContent = 'Tổng: ' + questions.length + ' câu';

      function updateProgress() {
        var count = Object.keys(answers).length;
        document.getElementById('answeredLabel').textContent = 'Đã làm ' + count + ' / ' + questions.length + ' câu';
        var pct = questions.length > 0 ? Math.round((count / questions.length) * 100) : 0;
        document.getElementById('progressFill').style.width = pct + '%';
      }

      function renderQuestions() {
        var container = document.getElementById('questionsContainer');
        container.innerHTML = '';

        questions.forEach(function (q, idx) {
          var card = document.createElement('div');
          card.className = 'card';
          card.id = 'qcard-' + q.id;

          var meta = document.createElement('div');
          meta.className = 'q-meta';
          meta.textContent = 'Câu ' + (idx + 1) + ' / ' + questions.length + ' · ' + q.lessonRef + ' · ' + q.skillTag;
          card.appendChild(meta);

          var sit = document.createElement('div');
          sit.className = 'situation';
          sit.textContent = q.situation;
          card.appendChild(sit);

          var title = document.createElement('div');
          title.className = 'q-title';
          title.textContent = q.question;
          card.appendChild(title);

          var list = document.createElement('div');
          list.className = 'opt-list';

          q.options.forEach(function (optText, optIdx) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'opt';
            if (submitted && DATA.showAnswersAfterSubmit) {
              if (optIdx === q.correctIndex) btn.classList.add('correct');
              else if (answers[q.id] === optIdx) btn.classList.add('wrong');
            } else if (answers[q.id] === optIdx) {
              btn.classList.add('selected');
            }
            btn.disabled = submitted;

            var badge = document.createElement('span');
            badge.className = 'letter';
            badge.textContent = LETTERS[optIdx] || String(optIdx + 1);
            btn.appendChild(badge);

            var span = document.createElement('span');
            span.textContent = optText;
            btn.appendChild(span);

            btn.addEventListener('click', function () {
              if (submitted) return;
              answers[q.id] = optIdx;
              updateProgress();
              renderQuestions();
            });
            list.appendChild(btn);
          });
          card.appendChild(list);

          if (submitted && DATA.showAnswersAfterSubmit) {
            var exp = document.createElement('div');
            exp.className = 'explain';
            var right = answers[q.id] === q.correctIndex;
            exp.textContent = (right ? 'Đúng rồi! ' : 'Đáp án đúng là ' + LETTERS[q.correctIndex] + '. ') + q.explanation;
            card.appendChild(exp);
          }

          container.appendChild(card);
        });
      }

      function showValidation(msg) {
        var box = document.getElementById('validationBox');
        box.textContent = msg;
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      function hideValidation() {
        document.getElementById('validationBox').classList.add('hidden');
      }

      function buildSummaryText(report) {
        return [
          'KẾT QUẢ ÔN TẬP TIN HỌC 3',
          'Chủ đề: ' + DATA.topicCode + ' - ' + DATA.topicTitle,
          'Họ và tên: ' + report.studentName,
          'Lớp: ' + report.studentClass,
          'Thời gian nộp: ' + report.submittedAt,
          'Điểm (thang 10): ' + report.score10 + ' / 10',
          'Số câu đúng: ' + report.correctCount + ' / ' + report.totalQuestions + ' (' + report.percent + '%)',
          'Chi tiết: ' + report.details
        ].join('\\n');
      }

      document.getElementById('submitBtn').addEventListener('click', function () {
        if (submitted) return;
        var name = document.getElementById('studentName').value.trim();
        var cls = document.getElementById('studentClass').value.trim();
        if (!name) { showValidation('Em hãy nhập Họ và tên trước khi nộp bài nhé!'); document.getElementById('studentName').focus(); return; }
        if (!cls) { showValidation('Em hãy nhập tên Lớp (ví dụ: 3A) trước khi nộp bài nhé!'); document.getElementById('studentClass').focus(); return; }

        var unanswered = questions.filter(function (q) { return answers[q.id] === undefined; });
        if (unanswered.length > 0) {
          showValidation('Còn ' + unanswered.length + ' câu chưa chọn đáp án. Em hãy trả lời hết rồi bấm Nộp bài nhé!');
          var el = document.getElementById('qcard-' + unanswered[0].id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        hideValidation();
        submitted = true;
        document.getElementById('studentName').disabled = true;
        document.getElementById('studentClass').disabled = true;

        var correctCount = 0;
        var detailParts = [];
        questions.forEach(function (q, idx) {
          var picked = answers[q.id];
          var ok = picked === q.correctIndex;
          if (ok) correctCount += 1;
          detailParts.push('C' + (idx + 1) + ':' + (LETTERS[picked] || '?') + (ok ? '(Đ)' : '(S->' + LETTERS[q.correctIndex] + ')'));
        });

        var total = questions.length;
        var score10 = ((correctCount / total) * 10).toFixed(1);
        var percent = Math.round((correctCount / total) * 100);
        var report = {
          submittedAt: new Date().toLocaleString('vi-VN'),
          studentName: name,
          studentClass: cls,
          topicTitle: DATA.topicCode + ': ' + DATA.topicTitle,
          score10: score10,
          correctCount: correctCount,
          totalQuestions: total,
          percent: percent,
          details: detailParts.join(', ')
        };

        var summaryText = buildSummaryText(report);
        document.getElementById('submitBar').classList.add('hidden');
        renderQuestions();

        var rc = document.getElementById('resultCard');
        rc.classList.remove('hidden');
        rc.innerHTML = '';

        var h = document.createElement('h2');
        h.style.margin = '0 0 6px';
        h.textContent = percent >= 70 ? 'Chúc mừng ' + name + ' đã hoàn thành bài làm!' : 'Em đã nộp bài thành công!';
        rc.appendChild(h);

        var sub = document.createElement('p');
        sub.className = 'muted';
        sub.textContent = 'Học sinh: ' + name + ' · Lớp: ' + cls + ' · Nộp lúc: ' + report.submittedAt;
        rc.appendChild(sub);

        var grid = document.createElement('div');
        grid.className = 'score-grid';
        [
          ['Điểm (thang 10)', score10 + 'đ'],
          ['Số câu đúng', correctCount + ' / ' + total],
          ['Tỉ lệ đúng', percent + '%']
        ].forEach(function (pair) {
          var box = document.createElement('div');
          box.className = 'score-box';
          var lbl = document.createElement('div');
          lbl.className = 'muted';
          lbl.textContent = pair[0];
          var val = document.createElement('div');
          val.className = 'score-val';
          val.textContent = pair[1];
          box.appendChild(lbl);
          box.appendChild(val);
          grid.appendChild(box);
        });
        rc.appendChild(grid);

        var statusEl = document.createElement('div');
        rc.appendChild(statusEl);

        if (DATA.sheetWebhookUrl) {
          statusEl.className = 'status-warn';
          statusEl.textContent = 'Đang gửi kết quả tự động về bảng điểm Google Sheets của giáo viên...';
          fetch(DATA.sheetWebhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(report)
          }).then(function () {
            statusEl.className = 'status-ok';
            statusEl.textContent = 'Đã gửi kết quả về Google Sheets của giáo viên! Em có thể chụp màn hình hoặc gửi thêm qua Email/Zalo nếu cô yêu cầu.';
          }).catch(function () {
            statusEl.className = 'status-warn';
            statusEl.textContent = 'Không gửi tự động được (có thể máy đang mất mạng). Em hãy bấm "Sao chép gửi Zalo" hoặc "Tải phiếu kết quả" để nộp cho giáo viên nhé!';
          });
        } else {
          statusEl.className = 'status-ok';
          statusEl.textContent = 'Hãy bấm một trong các nút bên dưới để gửi kết quả về cho giáo viên!';
        }

        var actions = document.createElement('div');
        actions.className = 'actions no-print';

        if (DATA.teacherEmail) {
          var mailLink = document.createElement('a');
          mailLink.className = 'btn btn-primary';
          mailLink.href = 'mailto:' + encodeURIComponent(DATA.teacherEmail) +
            '?subject=' + encodeURIComponent('[Tin học 3] ' + DATA.topicCode + ' - ' + name + ' - Lớp ' + cls) +
            '&body=' + encodeURIComponent(summaryText);
          mailLink.textContent = 'Gửi qua Email giáo viên';
          actions.appendChild(mailLink);
        }

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'btn btn-green';
        copyBtn.textContent = 'Sao chép kết quả gửi Zalo';
        copyBtn.addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryText).then(function () {
              copyBtn.textContent = 'Đã sao chép! Dán gửi Zalo ngay';
            });
          } else {
            var ta = document.createElement('textarea');
            ta.value = summaryText;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            copyBtn.textContent = 'Đã sao chép! Dán gửi Zalo ngay';
          }
        });
        actions.appendChild(copyBtn);

        var dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'btn btn-outline';
        dlBtn.textContent = 'Tải phiếu kết quả (.txt)';
        dlBtn.addEventListener('click', function () {
          var blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
          var u = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = u;
          a.download = 'KetQua_ChuDe' + DATA.topicId + '_' + name.replace(/\\s+/g, '_') + '_' + cls.replace(/\\s+/g, '_') + '.txt';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
        });
        actions.appendChild(dlBtn);

        var printBtn = document.createElement('button');
        printBtn.type = 'button';
        printBtn.className = 'btn btn-outline';
        printBtn.textContent = 'In / Lưu PDF';
        printBtn.addEventListener('click', function () { window.print(); });
        actions.appendChild(printBtn);

        rc.appendChild(actions);
        rc.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      updateProgress();
      renderQuestions();
    })();
  </script>
</body>
</html>`;
}

export function downloadStandaloneQuizHtml(topic: TopicData, cfg: ShareQuizConfig): void {
  const html = generateStandaloneQuizHtml(topic, cfg);
  const filename = `Bai_On_Tap_Chu_De_${topic.id}_${safeFileSlug(topic.shortTitle)}.html`;
  downloadTextFile(filename, html, 'text/html;charset=utf-8');
}
