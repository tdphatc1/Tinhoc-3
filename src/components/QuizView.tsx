import { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award, Gamepad2, Link2 } from 'lucide-react';
import { TopicData } from '../types';
import { playClick, playCorrect, playWrong, playVictory } from '../utils/sound';
import { CompanionAvatar } from './lessons/CompanionAvatar';

interface QuizViewProps {
  topic: TopicData;
  soundEnabled: boolean;
  onComplete: (score: number, total: number) => void;
  onGoToGame: () => void;
  onShareQuiz?: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({ topic, soundEnabled, onComplete, onGoToGame, onShareQuiz }: QuizViewProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = topic.questions;
  const current = questions[index];
  const isCorrect = selected !== null && selected === current.correctIndex;

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      playWrong(soundEnabled);
      setStreak(0);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      playVictory(soundEnabled);
      setFinished(true);
      onComplete(score, questions.length);
    }
  };

  const handleRestart = () => {
    playClick(soundEnabled);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  if (finished) {
    const ratio = score / questions.length;
    const passed = ratio >= 0.7;
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-8 text-center max-w-2xl mx-auto animate-pop">
        <div className="flex justify-center mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center border"
            style={{
              backgroundColor: passed ? '#ECFDF5' : '#FFFBEB',
              borderColor: passed ? '#A7F3D0' : '#FDE68A',
              color: passed ? '#059669' : '#D97706',
            }}
          >
            <Award className="w-9 h-9" />
          </div>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-[#172B4D]">
          {passed ? 'Tuyệt vời! Em đã hoàn thành bài trắc nghiệm!' : 'Cố gắng thêm chút nữa nhé!'}
        </h3>
        <p className="text-[#526480] mt-2">
          {topic.code}: {topic.title}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-xs text-[#526480]">Số câu đúng</div>
            <div className="text-2xl font-mono font-bold text-[#172B4D] tabular-nums mt-1">
              {score} / {questions.length}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-xs text-[#526480]">Đạt được</div>
            <div className="text-2xl font-mono font-bold tabular-nums mt-1" style={{ color: passed ? '#059669' : '#D97706' }}>
              {Math.round(ratio * 100)}%
            </div>
          </div>
        </div>

        <p className="text-sm text-[#526480] mt-5">
          {passed
            ? 'Em đã nhận thêm 1 ngôi sao trắc nghiệm! Bây giờ hãy thử sức với Mini Game ôn tập cuối chủ đề nhé.'
            : 'Đạt từ 70% trở lên để mở khoá ngôi sao trắc nghiệm. Em có thể xem lại video bài học rồi làm lại.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] font-semibold text-sm hover:bg-[#F4F7FA] whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại
          </button>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onGoToGame();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-95 whitespace-nowrap"
            style={{ backgroundColor: topic.accentHex }}
          >
            <Gamepad2 className="w-4 h-4" />
            Chơi Mini Game ôn tập
          </button>
        </div>
      </div>
    );
  }

  const pct = ((index + (selected !== null ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Progress bar & counters */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-semibold text-[#172B4D] tabular-nums">
          Câu {index + 1} / {questions.length}
          <span className="text-[#526480] font-normal mx-2">·</span>
          <span className="text-[#526480] font-medium">{current.lessonRef}</span>
          <span className="text-[#526480] font-normal mx-2">·</span>
          <span className="text-[#526480] font-medium">{current.skillTag}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm font-mono font-semibold text-[#0284C7] tabular-nums">
            Điểm: {score}
            {streak >= 2 && <span className="text-amber-600 ml-3">Đúng liên tiếp: {streak}</span>}
          </div>
          {onShareQuiz && (
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                onShareQuiz();
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] hover:bg-white text-xs font-semibold text-[#172B4D] whitespace-nowrap"
            >
              <Link2 className="w-3.5 h-3.5 text-[#0284C7]" />
              Tạo link HTML
            </button>
          )}
        </div>
        <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, backgroundColor: topic.accentHex }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div key={current.id} className="bg-white border border-[#DCE4EE] rounded-2xl p-6 md:p-7 space-y-5 animate-pop">
        <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
          <CompanionAvatar name={topic.companion} size={42} />
          <div>
            <div className="text-xs font-semibold text-[#526480]">Tình huống thực tế</div>
            <p className="text-sm md:text-[15px] text-[#172B4D] leading-relaxed mt-1">{current.situation}</p>
          </div>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-[#172B4D] leading-snug text-balance">
          {current.question}
        </h3>

        <div className="grid grid-cols-1 gap-2.5">
          {current.options.map((opt, optIdx) => {
            const isPicked = selected === optIdx;
            const isRightAnswer = optIdx === current.correctIndex;
            let stateClass = 'bg-white border-[#DCE4EE] hover:border-[#0284C7] hover:bg-[#F8FAFC] text-[#172B4D]';
            if (selected !== null) {
              if (isRightAnswer) {
                stateClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              } else if (isPicked && !isRightAnswer) {
                stateClass = 'bg-rose-50 border-rose-500 text-rose-950 animate-shake';
              } else {
                stateClass = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelect(optIdx)}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border text-left flex items-center gap-3.5 transition-colors ${stateClass}`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-mono font-bold shrink-0 border ${
                    selected !== null && isRightAnswer
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : selected !== null && isPicked
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE]'
                  }`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1 text-sm md:text-[15px] leading-snug">{opt}</span>
                {selected !== null && isRightAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                {selected !== null && isPicked && !isRightAnswer && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            className={`p-4 rounded-xl border text-sm leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop ${
              isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div>
              <strong>{isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}</strong> {current.explanation}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm shrink-0 whitespace-nowrap"
              style={{ backgroundColor: topic.accentHex }}
            >
              {index + 1 < questions.length ? 'Câu tiếp theo' : 'Xem kết quả'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
