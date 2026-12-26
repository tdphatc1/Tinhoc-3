import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Link2,
} from 'lucide-react';
import { ShareQuizConfig, TopicId } from '../types';
import { TOPICS } from '../data/curriculum';
import {
  GOOGLE_APPS_SCRIPT_CODE,
  buildShareableQuizUrl,
  downloadStandaloneQuizHtml,
  isValidEmail,
  isValidHttpsUrl,
  saveShareConfig,
} from '../utils/htmlQuizExport';
import { playClick, playCorrect } from '../utils/sound';

interface ShareQuizBuilderProps {
  config: ShareQuizConfig;
  soundEnabled: boolean;
  onChangeConfig: (next: ShareQuizConfig) => void;
  onPreviewTopic: (topicId: TopicId) => void;
  onBack: () => void;
}

export function ShareQuizBuilder({
  config,
  soundEnabled,
  onChangeConfig,
  onPreviewTopic,
  onBack,
}: ShareQuizBuilderProps) {
  const [copiedId, setCopiedId] = useState<TopicId | null>(null);
  const [scriptCopied, setScriptCopied] = useState(false);
  const [showScriptHelp, setShowScriptHelp] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);

  const update = (patch: Partial<ShareQuizConfig>) => {
    const next = { ...config, ...patch };
    onChangeConfig(next);
    saveShareConfig(next);
  };

  const copyLink = async (topicId: TopicId) => {
    const url = buildShareableQuizUrl(topicId, config);
    playCorrect(soundEnabled);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(topicId);
    window.setTimeout(() => setCopiedId((prev) => (prev === topicId ? null : prev)), 2200);
  };

  const copyAppsScript = async () => {
    playClick(soundEnabled);
    try {
      await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = GOOGLE_APPS_SCRIPT_CODE;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setScriptCopied(true);
    window.setTimeout(() => setScriptCopied(false), 2200);
  };

  const downloadAllTopics = () => {
    if (downloadingAll) return;
    playClick(soundEnabled);
    setDownloadingAll(true);
    TOPICS.forEach((t, idx) => {
      window.setTimeout(() => {
        downloadStandaloneQuizHtml(t, config);
        if (idx === TOPICS.length - 1) {
          setDownloadingAll(false);
        }
      }, idx * 320);
    });
  };

  const emailInvalid = config.teacherEmail.trim().length > 0 && !isValidEmail(config.teacherEmail);
  const webhookInvalid = config.sheetWebhookUrl.trim().length > 0 && !isValidHttpsUrl(config.sheetWebhookUrl);

  return (
    <div className="space-y-6 animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            onBack();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#526480] hover:text-[#172B4D] whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Trắc nghiệm
        </button>
      </div>

      {/* Heading */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-[#172B4D] text-balance">Tạo link HTML giao bài trắc nghiệm</h1>
        <p className="text-sm md:text-[15px] text-[#526480] max-w-3xl leading-relaxed">
          Chọn cấu hình nhận kết quả bên dưới, rồi sao chép <strong>link làm bài trực tuyến</strong> hoặc tải <strong>file .HTML độc lập</strong> gửi qua Zalo, Google Drive hay phòng máy tính. Học sinh nhập Họ tên, Lớp, làm bài và bấm <strong>Nộp bài</strong> để gửi kết quả về giáo viên.
        </p>
      </div>

      {/* Teacher Settings Form */}
      <section className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-5">
        <div className="pb-3 border-b border-[#DCE4EE]">
          <h2 className="text-lg font-bold text-[#172B4D]">1. Thông tin giáo viên &amp; nhận kết quả</h2>
          <p className="text-xs text-[#526480] mt-0.5">Tự động lưu trên máy của giáo viên để lần sau không cần nhập lại.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cfg-teacher" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Tên giáo viên (tùy chọn)
            </label>
            <input
              id="cfg-teacher"
              type="text"
              maxLength={80}
              value={config.teacherName}
              onChange={(e) => update({ teacherName: e.target.value })}
              placeholder="Ví dụ: Thầy Trần Đức Phát"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#172B4D] focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <div>
            <label htmlFor="cfg-email" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Email giáo viên nhận bài (tùy chọn)
            </label>
            <input
              id="cfg-email"
              type="email"
              maxLength={120}
              value={config.teacherEmail}
              onChange={(e) => update({ teacherEmail: e.target.value })}
              placeholder="Ví dụ: giaovien@truong.edu.vn"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#172B4D] focus:outline-none ${
                emailInvalid ? 'border-rose-400 focus:border-rose-500' : 'border-[#CBD5E1] focus:border-[#0284C7]'
              }`}
            />
            {emailInvalid && <p className="text-xs text-rose-600 mt-1">Email chưa đúng định dạng.</p>}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cfg-webhook" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Link Google Sheets Web App để tự động gom điểm (tùy chọn · https://script.google.com/...)
            </label>
            <input
              id="cfg-webhook"
              type="url"
              maxLength={300}
              value={config.sheetWebhookUrl}
              onChange={(e) => update({ sheetWebhookUrl: e.target.value })}
              placeholder="Dán link Web App từ Google Apps Script nếu muốn điểm tự đổ về Google Sheets"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono text-[#172B4D] focus:outline-none ${
                webhookInvalid ? 'border-rose-400 focus:border-rose-500' : 'border-[#CBD5E1] focus:border-[#0284C7]'
              }`}
            />
            {webhookInvalid && <p className="text-xs text-rose-600 mt-1">Link phải bắt đầu bằng https://</p>}

            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setShowScriptHelp((v) => !v);
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline"
            >
              {showScriptHelp ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {showScriptHelp ? 'Ẩn hướng dẫn tạo Google Sheets nhận điểm tự động' : 'Cách tạo link Google Sheets nhận điểm tự động (4 bước đơn giản)'}
            </button>

            {showScriptHelp && (
              <div className="mt-3 p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] space-y-3 text-xs text-[#172B4D]">
                <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                  <li>Mở <strong>Google Sheets</strong> → tạo 1 trang tính mới (ví dụ: <em>Bảng điểm Tin học 3</em>).</li>
                  <li>Vào menu <strong>Tiện ích mở rộng (Extensions) → Apps Script</strong> → xoá đoạn code cũ và dán đoạn mã bên dưới → bấm Lưu.</li>
                  <li>Bấm <strong>Triển khai (Deploy) → Tệp triển khai mới → Loại: Ứng dụng web</strong>, chọn quyền truy cập: <strong>Mọi người (Anyone)</strong> → Triển khai.</li>
                  <li>Sao chép đường dẫn <code>https://script.google.com/macros/s/.../exec</code> dán vào ô phía trên là xong!</li>
                </ol>
                <div className="relative">
                  <pre className="p-3 rounded-lg bg-slate-900 text-slate-100 text-[11px] font-mono overflow-x-auto leading-relaxed">
                    {GOOGLE_APPS_SCRIPT_CODE}
                  </pre>
                  <button
                    type="button"
                    onClick={copyAppsScript}
                    className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0284C7] text-white font-semibold hover:bg-[#0369A1]"
                  >
                    {scriptCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {scriptCopied ? 'Đã sao chép mã Apps Script' : 'Sao chép mã Apps Script'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cfg-note" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Lời dặn / Hạn nộp (tùy chọn)
            </label>
            <input
              id="cfg-note"
              type="text"
              maxLength={240}
              value={config.note}
              onChange={(e) => update({ note: e.target.value })}
              placeholder="Ví dụ: Hoàn thành trước 19h Chủ nhật, đọc kỹ tình huống trước khi chọn đáp án!"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#172B4D] focus:outline-none focus:border-[#0284C7]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-2 text-sm text-[#172B4D]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={config.shuffleQuestions}
              onChange={(e) => update({ shuffleQuestions: e.target.checked })}
              className="w-4 h-4 accent-[#0284C7]"
            />
            <span>Trộn ngẫu nhiên thứ tự câu hỏi</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={config.showAnswersAfterSubmit}
              onChange={(e) => update({ showAnswersAfterSubmit: e.target.checked })}
              className="w-4 h-4 accent-[#0284C7]"
            />
            <span>Cho học sinh xem đáp án &amp; giải thích sau khi nộp</span>
          </label>
        </div>

        <p className="text-xs text-[#526480] pt-1">
          Dù giáo viên không điền Email hay Google Sheets, mọi bài làm vẫn luôn có sẵn nút <strong>Sao chép kết quả gửi Zalo</strong>, <strong>Tải phiếu kết quả (.txt)</strong> và <strong>In / Lưu PDF</strong> để học sinh gửi về ngay.
        </p>
      </section>

      {/* 6 Topic HTML Links & Downloads */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#172B4D]">2. Lấy link HTML &amp; tải file cho từng chủ đề</h2>
            <p className="text-xs text-[#526480] mt-0.5">File .HTML mở trực tiếp bằng Chrome/Edge ngay trên máy tính kể cả khi không có mạng.</p>
          </div>
          <button
            type="button"
            disabled={downloadingAll}
            onClick={downloadAllTopics}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] disabled:opacity-60 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            {downloadingAll ? 'Đang tải...' : 'Tải cả 6 file .HTML'}
          </button>
        </div>

        {typeof window !== 'undefined' &&
          (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 leading-relaxed">
              Bạn đang mở bằng bản chạy nội bộ (<strong>{window.location.hostname}</strong>). Để gửi bài cho học sinh làm trên máy khác, hãy bấm <strong>Tải file .HTML</strong> (hoặc <strong>Tải cả 6 file .HTML</strong>) thay vì sao chép link nội bộ.
            </div>
          )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOPICS.map((t) => {
            const isCopied = copiedId === t.id;
            return (
              <div
                key={t.id}
                className="bg-white border border-[#DCE4EE] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#526480] tabular-nums">
                    {t.code} · {t.questions.length} câu hỏi · {t.pages}
                  </div>
                  <h3 className="text-lg font-bold text-[#172B4D] leading-snug">{t.title}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#DCE4EE]">
                  <button
                    type="button"
                    onClick={() => copyLink(t.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90"
                    style={{ backgroundColor: isCopied ? '#059669' : t.accentHex }}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                    {isCopied ? 'Đã sao chép link!' : 'Sao chép link'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      downloadStandaloneQuizHtml(t, config);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] hover:bg-white text-xs font-semibold text-[#172B4D] whitespace-nowrap"
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-[#0284C7]" />
                    Tải file .HTML
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      onPreviewTopic(t.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE4EE] bg-white hover:bg-[#F4F7FA] text-xs font-semibold text-[#526480] hover:text-[#172B4D] whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Xem trước
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
