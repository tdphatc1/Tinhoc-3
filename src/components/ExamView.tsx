import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Award,
  Send,
} from 'lucide-react';
import { ExamConfig } from '../data/exams';
import { playClick, playVictory } from '../utils/sound';

interface ExamViewProps {
  exam: ExamConfig;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (score: number, total: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function ExamView({ exam, soundEnabled, onBack, onComplete }: ExamViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => exam.questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [showWrongOnly, setShowWrongOnly] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [timerVisible, setTimerVisible] = useState(true);

  const questions = exam.questions;
  const current = questions[currentIdx];
  const answeredCount = answers.filter((a) => a !== null).length;

  useEffect(() => {
    if (submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted]);

  const finishExam = () => {
    const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0), 0);
    setSubmitted(true);
    setConfirmSubmit(false);
    playVictory(soundEnabled);
    onComplete(score, questions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (secondsLeft === 0 && !submitted) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submitted]);

  const restart = () => {
    playClick(soundEnabled);
    setCurrentIdx(0);
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    setConfirmSubmit(false);
    setShowWrongOnly(false);
    setSecondsLeft(exam.durationMinutes * 60);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (submitted) {
    const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0), 0);
    const scale10 = Math.round((score / questions.length) * 100) / 10;
    const levelText =
      scale10 >= 9
        ? 'Hoàn thành xuất sắc!'
        : scale10 >= 7
          ? 'Hoàn thành tốt!'
          : scale10 >= 5
            ? 'Hoàn thành — cố gắng thêm nhé!'
            : 'Cần ôn tập lại các bài học nhé!';
    const reviewItems = questions
      .map((q, i) => ({ q, i, picked: answers[i], ok: answers[i] === q.correctIndex }))
      .filter((item) => (showWrongOnly ? !item.ok : true));

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pop">
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-6 md:p-8 text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center border mx-auto mb-4"
            style={{ backgroundColor: exam.softBg, borderColor: exam.borderHex, color: exam.accentHex }}
          >
            <Award className="w-9 h-9" />
          </div>
          <div className="text-xs font-semibold text-[#526480]">{exam.title} · {exam.scope}</div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#172B4D] mt-1">{levelText}</h2>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <div className="text-xs text-[#526480]">Số câu đúng</div>
              <div className="text-2xl font-mono font-bold text-[#172B4D] tabular-nums mt-1">
                {score} / {questions.length}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <div className="text-xs text-[#526480]">Điểm thang 10</div>
              <div className="text-2xl font-mono font-bold tabular-nums mt-1" style={{ color: exam.accentHex }}>
                {scale10.toFixed(1)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] col-span-2 sm:col-span-1">
              <div className="text-xs text-[#526480]">Số câu sai</div>
              <div className="text-2xl font-mono font-bold text-rose-600 tabular-nums mt-1">
                {questions.length - score}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] font-semibold text-sm hover:bg-[#F4F7FA]"
            >
              <ArrowLeft className="w-4 h-4" />
              Danh sách đề thi
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm"
              style={{ backgroundColor: exam.accentHex }}
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại đề này
            </button>
          </div>
        </div>

        {/* Review answers */}
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#DCE4EE]">
            <h3 className="text-xl font-bold text-[#172B4D]">Xem lại đáp án chi tiết</h3>
            <div className="flex gap-1 p-1 bg-[#F4F7FA] rounded-xl border border-[#DCE4EE]">
              <button
                type="button"
                onClick={() => setShowWrongOnly(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  !showWrongOnly ? 'bg-white text-[#172B4D] shadow-sm' : 'text-[#526480]'
                }`}
              >
                Tất cả ({questions.length})
              </button>
              <button
                type="button"
                onClick={() => setShowWrongOnly(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  showWrongOnly ? 'bg-white text-rose-700 shadow-sm' : 'text-[#526480]'
                }`}
              >
                Câu sai ({questions.length - score})
              </button>
            </div>
          </div>

          {reviewItems.length === 0 ? (
            <p className="text-center text-sm text-emerald-700 font-semibold py-6">
              Xuất sắc! Em đã trả lời đúng tất cả các câu hỏi trong đề.
            </p>
          ) : (
            <div className="space-y-3">
              {reviewItems.map(({ q, i, picked, ok }) => (
                <div
                  key={`${q.id}-${i}`}
                  className={`p-4 rounded-xl border ${
                    ok ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {ok ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 text-sm space-y-1">
                      <div className="font-bold text-[#172B4D]">
                        Câu {i + 1} ({q.lessonRef}): {q.question}
                      </div>
                      <div className="text-xs text-[#526480]">
                        Em chọn:{' '}
                        <strong className={ok ? 'text-emerald-700' : 'text-rose-700'}>
                          {picked !== null ? `${OPTION_LETTERS[picked]}. ${q.options[picked]}` : 'Chưa chọn'}
                        </strong>
                      </div>
                      {!ok && (
                        <div className="text-xs text-emerald-800">
                          Đáp án đúng: <strong>{OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}</strong>
                        </div>
                      )}
                      <div className="text-xs text-[#172B4D] pt-1">{q.explanation}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5 animate-pop">
      {/* Header bar */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#526480] hover:text-[#172B4D]"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </button>
          <span className="text-[#DCE4EE]">|</span>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-[#172B4D]">{exam.title}</h1>
            <div className="text-xs text-[#526480]">
              {exam.scope} · Đã làm {answeredCount}/{questions.length} câu
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTimerVisible((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] text-xs font-mono font-semibold text-[#172B4D] tabular-nums"
            title="Ẩn/hiện đồng hồ"
          >
            <Clock className="w-3.5 h-3.5" style={{ color: exam.accentHex }} />
            {timerVisible ? timeText : 'Ẩn giờ'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (answeredCount < questions.length) {
                setConfirmSubmit(true);
              } else {
                finishExam();
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold whitespace-nowrap"
            style={{ backgroundColor: exam.accentHex }}
          >
            <Send className="w-3.5 h-3.5" />
            Nộp bài
          </button>
        </div>
      </div>

      {confirmSubmit && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-amber-950 animate-pop">
          <span>
            Em còn <strong>{questions.length - answeredCount} câu</strong> chưa chọn đáp án. Em vẫn muốn nộp bài ngay?
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={finishExam}
              className="px-3.5 py-1.5 rounded-lg bg-amber-600 text-white font-semibold text-xs"
            >
              Nộp luôn
            </button>
            <button
              type="button"
              onClick={() => setConfirmSubmit(false)}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 font-semibold text-xs"
            >
              Làm tiếp
            </button>
          </div>
        </div>
      )}

      {/* Main split: Question + Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-5 items-start">
        <div key={currentIdx} className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-7 space-y-5 animate-pop">
          <div className="text-xs font-semibold text-[#526480] tabular-nums">
            Câu {currentIdx + 1} / {questions.length} · {current.lessonRef} · {current.skillTag}
          </div>

          <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-sm text-[#172B4D] leading-relaxed">
            <strong>Tình huống:</strong> {current.situation}
          </div>

          <h2 className="text-xl font-bold text-[#172B4D] leading-snug text-balance">{current.question}</h2>

          <div className="space-y-2.5">
            {current.options.map((opt, optIdx) => {
              const picked = answers[currentIdx] === optIdx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setAnswers((prev) => {
                      const next = [...prev];
                      next[currentIdx] = optIdx;
                      return next;
                    });
                  }}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                    picked
                      ? 'text-[#0C4A6E] font-semibold'
                      : 'bg-white border-[#DCE4EE] hover:bg-[#F8FAFC] text-[#172B4D]'
                  }`}
                  style={
                    picked
                      ? { backgroundColor: exam.softBg, borderColor: exam.accentHex }
                      : undefined
                  }
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-mono font-bold shrink-0 border ${
                      picked ? 'text-white border-transparent' : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE]'
                    }`}
                    style={picked ? { backgroundColor: exam.accentHex } : undefined}
                  >
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span className="text-sm md:text-[15px] leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#DCE4EE] flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                playClick(soundEnabled);
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCE4EE] text-sm font-semibold text-[#172B4D] disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" />
              Câu trước
            </button>
            <button
              type="button"
              disabled={currentIdx === questions.length - 1}
              onClick={() => {
                playClick(soundEnabled);
                setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-40"
              style={{ backgroundColor: exam.accentHex }}
            >
              Câu sau
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Jump Grid */}
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-4 space-y-3">
          <div className="text-sm font-bold text-[#172B4D]">Danh sách câu hỏi</div>
          <div className="grid grid-cols-5 gap-1.5">
            {questions.map((_, i) => {
              const isCurrent = i === currentIdx;
              const isDone = answers[i] !== null;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setCurrentIdx(i);
                  }}
                  className={`h-9 rounded-lg font-mono text-xs font-bold border transition-colors tabular-nums ${
                    isCurrent
                      ? 'text-white border-transparent'
                      : isDone
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-[#F4F7FA] border-[#DCE4EE] text-[#526480] hover:bg-white'
                  }`}
                  style={isCurrent ? { backgroundColor: exam.accentHex } : undefined}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-[#526480] pt-2 border-t border-[#DCE4EE] space-y-1">
            <div>Ô xanh lá: Đã chọn đáp án</div>
            <div>Ô xám: Chưa trả lời</div>
          </div>
        </div>
      </div>
    </div>
  );
}
