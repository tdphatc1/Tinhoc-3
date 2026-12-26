import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  Mail,
  Printer,
  Send,
  XCircle,
  AlertCircle,
  ArrowLeft,
  Check,
} from 'lucide-react';
import { ShareQuizConfig, TopicData } from '../types';
import { downloadTextFile, isValidEmail, isValidHttpsUrl } from '../utils/htmlQuizExport';
import { playClick, playCorrect, playVictory, playWrong } from '../utils/sound';

const LETTERS = ['A', 'B', 'C', 'D'];

interface StudentQuizSheetProps {
  topic: TopicData;
  config: ShareQuizConfig;
  soundEnabled: boolean;
  isPreview?: boolean;
  onBack?: () => void;
  onSubmitRecord?: (score: number, total: number, studentName: string) => void;
}

export function StudentQuizSheet({
  topic,
  config,
  soundEnabled,
  isPreview = false,
  onBack,
  onSubmitRecord,
}: StudentQuizSheetProps) {
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [validationMsg, setValidationMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedAt, setSubmittedAt] = useState('');
  const [sheetStatus, setSheetStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const questions = useMemo(() => {
    const list = [...topic.questions];
    if (config.shuffleQuestions) {
      for (let i = list.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [topic.questions, config.shuffleQuestions]);

  const answeredCount = Object.keys(answers).length;
  const pctDone = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const correctCount = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const score10 = questions.length > 0 ? ((correctCount / questions.length) * 10).toFixed(1) : '0.0';
  const percent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  const detailsText = questions
    .map((q, idx) => {
      const picked = answers[q.id];
      const ok = picked === q.correctIndex;
      return `C${idx + 1}:${LETTERS[picked] ?? '?'}${ok ? '(Đ)' : `(S->${LETTERS[q.correctIndex]})`}`;
    })
    .join(', ');

  const summaryText = [
    'KẾT QUẢ ÔN TẬP TIN HỌC 3',
    `Chủ đề: ${topic.code} - ${topic.title}`,
    `Họ và tên: ${studentName.trim()}`,
    `Lớp: ${studentClass.trim()}`,
    `Thời gian nộp: ${submittedAt}`,
    `Điểm (thang 10): ${score10} / 10`,
    `Số câu đúng: ${correctCount} / ${questions.length} (${percent}%)`,
    `Chi tiết: ${detailsText}`,
  ].join('\n');

  const handleSelect = (qId: string, optIdx: number) => {
    if (submitted) return;
    playClick(soundEnabled);
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setValidationMsg(null);
  };

  const handleSubmit = async () => {
    if (submitted) return;
    const cleanName = studentName.trim();
    const cleanClass = studentClass.trim();

    if (!cleanName) {
      playWrong(soundEnabled);
      setValidationMsg('Em hãy nhập Họ và tên trước khi nộp bài nhé!');
      return;
    }
    if (!cleanClass) {
      playWrong(soundEnabled);
      setValidationMsg('Em hãy nhập tên Lớp (ví dụ: 3A) trước khi nộp bài nhé!');
      return;
    }

    const unanswered = questions.filter((q) => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      playWrong(soundEnabled);
      setValidationMsg(`Còn ${unanswered.length} câu chưa chọn đáp án. Em hãy trả lời hết rồi bấm Nộp bài nhé!`);
      const el = document.getElementById(`sq-${unanswered[0].id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const nowLabel = new Date().toLocaleString('vi-VN');
    setValidationMsg(null);
    setSubmittedAt(nowLabel);
    setSubmitted(true);
    if (correctCount / questions.length >= 0.7) playVictory(soundEnabled);
    else playCorrect(soundEnabled);

    if (onSubmitRecord) {
      onSubmitRecord(correctCount, questions.length, cleanName);
    }

    const report = {
      submittedAt: nowLabel,
      studentName: cleanName,
      studentClass: cleanClass,
      topicTitle: `${topic.code}: ${topic.title}`,
      score10,
      correctCount,
      totalQuestions: questions.length,
      percent,
      details: detailsText,
    };

    if (isValidHttpsUrl(config.sheetWebhookUrl)) {
      setSheetStatus('sending');
      try {
        await fetch(config.sheetWebhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(report),
        });
        setSheetStatus('sent');
      } catch {
        setSheetStatus('error');
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyResult = async () => {
    playClick(soundEnabled);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = summaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const mailtoHref = isValidEmail(config.teacherEmail)
    ? `mailto:${encodeURIComponent(config.teacherEmail.trim())}?subject=${encodeURIComponent(
        `[Tin học 3] ${topic.code} - ${studentName.trim()} - Lớp ${studentClass.trim()}`
      )}&body=${encodeURIComponent(summaryText)}`
    : null;

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-pop">
      {isPreview && onBack && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:text-[#0284C7] whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại trang tạo link HTML
          </button>
          <span className="text-xs font-semibold text-[#0369A1]">Chế độ xem trước bài làm của học sinh</span>
        </div>
      )}

      {/* Header Card */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-6 space-y-2">
        <div className="text-xs font-semibold" style={{ color: topic.accentHex }}>
          Tin học 3 · Kết nối tri thức · {topic.code} ({topic.pages})
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D] leading-snug text-balance">
          Bài ôn tập: {topic.title}
        </h1>
        <p className="text-sm text-[#526480]">
          Tổng cộng {questions.length} câu hỏi trắc nghiệm
          {config.teacherName.trim() ? ` · Giáo viên: ${config.teacherName.trim()}` : ''}
        </p>
        {config.note.trim() && (
          <div
            className="mt-3 p-3.5 rounded-xl border text-sm text-[#172B4D]"
            style={{ backgroundColor: topic.softBg, borderColor: topic.borderHex }}
          >
            <strong>Lời dặn của giáo viên:</strong> {config.note.trim()}
          </div>
        )}
      </div>

      {/* Student Info Card */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="text-base font-bold text-[#172B4D]">Thông tin học sinh</div>
        <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_0.8fr] gap-4">
          <div>
            <label htmlFor="sq-name" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Họ và tên học sinh *
            </label>
            <input
              id="sq-name"
              type="text"
              disabled={submitted}
              maxLength={80}
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                setValidationMsg(null);
              }}
              placeholder="Ví dụ: Nguyễn Minh An"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[15px] text-[#172B4D] disabled:bg-[#F4F7FA] focus:outline-none focus:border-[#0284C7]"
            />
          </div>
          <div>
            <label htmlFor="sq-class" className="block text-xs font-semibold text-[#526480] mb-1.5">
              Lớp *
            </label>
            <input
              id="sq-class"
              type="text"
              disabled={submitted}
              maxLength={20}
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value);
                setValidationMsg(null);
              }}
              placeholder="Ví dụ: 3A"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[15px] text-[#172B4D] disabled:bg-[#F4F7FA] focus:outline-none focus:border-[#0284C7]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#526480] tabular-nums">
            <span>Đã trả lời {answeredCount} / {questions.length} câu</span>
            <span>{pctDone}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${pctDone}%`, backgroundColor: topic.accentHex }}
            />
          </div>
        </div>
      </div>

      {/* Result Card after Submit */}
      {submitted && (
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-6 space-y-4 animate-bounce-in">
          <div>
            <h2 className="text-2xl font-bold text-[#172B4D]">
              {percent >= 70 ? `Chúc mừng ${studentName.trim()} đã hoàn thành bài!` : 'Em đã nộp bài thành công!'}
            </h2>
            <p className="text-sm text-[#526480] mt-1">
              Học sinh: <strong className="text-[#172B4D]">{studentName.trim()}</strong> · Lớp:{' '}
              <strong className="text-[#172B4D]">{studentClass.trim()}</strong> · Nộp lúc: {submittedAt}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-center">
              <div className="text-xs text-[#526480]">Điểm (thang 10)</div>
              <div className="font-mono text-3xl font-bold tabular-nums mt-1" style={{ color: topic.accentHex }}>
                {score10}đ
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-center">
              <div className="text-xs text-[#526480]">Số câu đúng</div>
              <div className="font-mono text-3xl font-bold text-[#172B4D] tabular-nums mt-1">
                {correctCount} / {questions.length}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-center">
              <div className="text-xs text-[#526480]">Tỉ lệ đúng</div>
              <div className="font-mono text-3xl font-bold tabular-nums mt-1 text-[#059669]">{percent}%</div>
            </div>
          </div>

          {sheetStatus === 'sending' && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
              Đang gửi kết quả tự động về bảng điểm Google Sheets của giáo viên...
            </div>
          )}
          {sheetStatus === 'sent' && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-semibold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              Đã gửi kết quả về Google Sheets của giáo viên!
            </div>
          )}
          {sheetStatus === 'error' && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
              Không gửi tự động được (có thể do mất mạng). Em hãy dùng nút sao chép gửi Zalo hoặc tải phiếu kết quả bên dưới nhé!
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-1 print:hidden">
            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold whitespace-nowrap"
                style={{ backgroundColor: topic.accentHex }}
              >
                <Mail className="w-4 h-4" />
                Gửi qua Email giáo viên
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyResult}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-semibold hover:bg-[#047857] whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Đã sao chép gửi Zalo!' : 'Sao chép kết quả gửi Zalo'}
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                const slug = studentName.trim().replace(/\s+/g, '_') || 'HocSinh';
                const clsSlug = studentClass.trim().replace(/\s+/g, '_') || 'Lop3';
                downloadTextFile(`KetQua_ChuDe${topic.id}_${slug}_${clsSlug}.txt`, summaryText);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] text-sm font-semibold hover:bg-[#F4F7FA] whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Tải phiếu kết quả (.txt)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] text-sm font-semibold hover:bg-[#F4F7FA] whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              In / Lưu PDF
            </button>
          </div>
        </div>
      )}

      {validationMsg && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-sm font-semibold flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>{validationMsg}</span>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctIndex;
          return (
            <div key={q.id} id={`sq-${q.id}`} className="bg-white border border-[#DCE4EE] rounded-2xl p-5 sm:p-6 space-y-3.5">
              <div className="text-xs font-semibold text-[#526480] tabular-nums">
                Câu {idx + 1} / {questions.length} · {q.lessonRef} · {q.skillTag}
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-sm text-[#172B4D] leading-relaxed">
                {q.situation}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#172B4D] leading-snug">{q.question}</h3>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isCorrectOpt = optIdx === q.correctIndex;
                  let style = 'border-[#DCE4EE] bg-white hover:bg-[#F8FAFC] hover:border-[#0284C7] text-[#172B4D]';
                  if (submitted && config.showAnswersAfterSubmit) {
                    if (isCorrectOpt) style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    else if (isPicked) style = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else if (isPicked) {
                    style = 'border-[#0284C7] bg-[#EFF8FF] text-[#0C4A6E] font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full min-h-[50px] px-4 py-2.5 rounded-xl border text-left flex items-center gap-3 transition-colors ${style}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 border ${
                          submitted && config.showAnswersAfterSubmit && isCorrectOpt
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : submitted && config.showAnswersAfterSubmit && isPicked
                              ? 'bg-rose-600 text-white border-rose-600'
                              : isPicked
                                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                                : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE]'
                        }`}
                      >
                        {LETTERS[optIdx]}
                      </span>
                      <span className="flex-1 text-sm sm:text-[15px] leading-snug">{opt}</span>
                      {submitted && config.showAnswersAfterSubmit && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {submitted && config.showAnswersAfterSubmit && isPicked && !isCorrectOpt && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && config.showAnswersAfterSubmit && (
                <div
                  className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                    isRight
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <strong>{isRight ? 'Đúng rồi!' : `Đáp án đúng là ${LETTERS[q.correctIndex]}.`}</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      {!submitted && (
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <span className="text-sm text-[#526480]">Kiểm tra kỹ Họ tên, Lớp và các câu đã chọn trước khi bấm nộp.</span>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm hover:opacity-95 min-h-[48px] whitespace-nowrap"
            style={{ backgroundColor: topic.accentHex }}
          >
            <Send className="w-4 h-4" />
            Nộp bài
          </button>
        </div>
      )}
    </div>
  );
}
