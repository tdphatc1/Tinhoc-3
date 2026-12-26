import { useCallback, useEffect, useState } from 'react';
import { Keyboard, RotateCcw, Trophy, ArrowLeft } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';

interface Course {
  id: 'home' | 'top' | 'bottom' | 'mix';
  label: string;
  desc: string;
  prompt: string;
}

const COURSES: Course[] = [
  { id: 'home', label: 'Hàng cơ sở', desc: 'ASDF JKL; (Có phím gờ F, J)', prompt: 'asdf jkl; fjdk slaj ghfg asdf jkl;' },
  { id: 'top', label: 'Hàng trên', desc: 'QWERTY UIOP', prompt: 'qwer uiop tyru ewoq piuy trew' },
  { id: 'bottom', label: 'Hàng dưới', desc: 'ZXCV BNM', prompt: 'zxcv bnm, vczx mnbv xzcv bnm' },
  { id: 'mix', label: 'Từ ngắn quen thuộc', desc: 'Kết hợp các hàng phím', prompt: 'hoa mai lop hoc tin hoc may tinh' },
];

const KEY_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.'],
];

const FINGER_MAP: Record<string, { finger: string; color: string }> = {
  Q: { finger: 'Ngón út trái', color: 'bg-rose-500' },
  A: { finger: 'Ngón út trái', color: 'bg-rose-500' },
  Z: { finger: 'Ngón út trái', color: 'bg-rose-500' },
  W: { finger: 'Ngón áp út trái', color: 'bg-amber-500' },
  S: { finger: 'Ngón áp út trái', color: 'bg-amber-500' },
  X: { finger: 'Ngón áp út trái', color: 'bg-amber-500' },
  E: { finger: 'Ngón giữa trái', color: 'bg-sky-500' },
  D: { finger: 'Ngón giữa trái', color: 'bg-sky-500' },
  C: { finger: 'Ngón giữa trái', color: 'bg-sky-500' },
  R: { finger: 'Ngón trỏ trái', color: 'bg-emerald-500' },
  T: { finger: 'Ngón trỏ trái', color: 'bg-emerald-500' },
  F: { finger: 'Ngón trỏ trái (phím có gờ)', color: 'bg-emerald-500' },
  G: { finger: 'Ngón trỏ trái', color: 'bg-emerald-500' },
  V: { finger: 'Ngón trỏ trái', color: 'bg-emerald-500' },
  B: { finger: 'Ngón trỏ trái', color: 'bg-emerald-500' },
  Y: { finger: 'Ngón trỏ phải', color: 'bg-teal-500' },
  U: { finger: 'Ngón trỏ phải', color: 'bg-teal-500' },
  H: { finger: 'Ngón trỏ phải', color: 'bg-teal-500' },
  J: { finger: 'Ngón trỏ phải (phím có gờ)', color: 'bg-teal-500' },
  N: { finger: 'Ngón trỏ phải', color: 'bg-teal-500' },
  M: { finger: 'Ngón trỏ phải', color: 'bg-teal-500' },
  I: { finger: 'Ngón giữa phải', color: 'bg-blue-500' },
  K: { finger: 'Ngón giữa phải', color: 'bg-blue-500' },
  ',': { finger: 'Ngón giữa phải', color: 'bg-blue-500' },
  O: { finger: 'Ngón áp út phải', color: 'bg-violet-500' },
  L: { finger: 'Ngón áp út phải', color: 'bg-violet-500' },
  '.': { finger: 'Ngón áp út phải', color: 'bg-violet-500' },
  P: { finger: 'Ngón út phải', color: 'bg-pink-500' },
  ';': { finger: 'Ngón út phải', color: 'bg-pink-500' },
  ' ': { finger: 'Hai ngón cái (Phím dấu cách)', color: 'bg-amber-600' },
};

interface Props {
  soundEnabled: boolean;
  onBack?: () => void;
  onComplete: (wpm: number, accuracy: number) => void;
}

export function TypingPracticeGame({ soundEnabled, onBack, onComplete }: Props) {
  const [courseIdx, setCourseIdx] = useState(0);
  const [typedIdx, setTypedIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [totalHits, setTotalHits] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [finished, setFinished] = useState(false);

  const course = COURSES[courseIdx];
  const text = course.prompt;
  const targetChar = text[typedIdx] ?? '';
  const targetUpper = targetChar.toUpperCase();
  const fingerInfo = FINGER_MAP[targetUpper] ?? { finger: 'Quan sát phím sáng trên bàn phím', color: 'bg-slate-500' };

  const accuracy = totalHits === 0 ? 100 : Math.max(0, Math.round(((totalHits - mistakes) / totalHits) * 100));
  const wpm = elapsedSec > 1 ? Math.round((typedIdx / 5 / elapsedSec) * 60) : 0;

  useEffect(() => {
    if (!startedAt || finished) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 300);
    return () => window.clearInterval(id);
  }, [startedAt, finished]);

  const resetCourse = (newIdx = courseIdx) => {
    playClick(soundEnabled);
    setCourseIdx(newIdx);
    setTypedIdx(0);
    setMistakes(0);
    setTotalHits(0);
    setStartedAt(null);
    setElapsedSec(0);
    setWrongFlash(false);
    setFinished(false);
  };

  const handleKeyInput = useCallback(
    (rawKey: string) => {
      if (finished) return;
      const key = rawKey.length === 1 ? rawKey.toLowerCase() : '';
      if (!key) return;
      if (!startedAt) setStartedAt(Date.now());
      setTotalHits((h) => h + 1);

      if (key === targetChar) {
        setWrongFlash(false);
        const nextIdx = typedIdx + 1;
        setTypedIdx(nextIdx);
        if (nextIdx >= text.length) {
          const finalElapsed = Math.max(1, (Date.now() - (startedAt ?? Date.now())) / 1000);
          const finalWpm = Math.round((text.length / 5 / finalElapsed) * 60);
          const finalAcc = Math.max(0, Math.round(((totalHits + 1 - mistakes) / (totalHits + 1)) * 100));
          setElapsedSec(Math.round(finalElapsed));
          setFinished(true);
          playVictory(soundEnabled);
          onComplete(finalWpm, finalAcc);
        } else {
          playClick(soundEnabled);
        }
      } else {
        setMistakes((m) => m + 1);
        setWrongFlash(true);
        playWrong(soundEnabled);
        window.setTimeout(() => setWrongFlash(false), 220);
      }
    },
    [finished, startedAt, targetChar, typedIdx, text.length, totalHits, mistakes, soundEnabled, onComplete]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ') e.preventDefault();
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        handleKeyInput(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyInput]);

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-pop">
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#DCE4EE]">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#526480] hover:text-[#172B4D]"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
              </button>
            )}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#EFF8FF] border border-[#BAE6FD] text-[#0284C7] flex items-center justify-center">
                <Keyboard className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#172B4D]">Luyện gõ 10 ngón (SGK Bài 5)</h1>
                <p className="text-xs text-[#526480]">Gõ đúng phím sáng trên màn hình — gõ xong đưa ngón tay về hàng cơ sở F, J.</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => resetCourse(courseIdx)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE4EE] text-xs font-semibold text-[#526480] hover:text-[#172B4D]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Gõ lại
          </button>
        </div>

        {/* Course Selector */}
        <div className="flex flex-wrap gap-2">
          {COURSES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => resetCourse(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                courseIdx === idx
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE] hover:bg-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Live Stats — matching SGK Hình 37 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-[11px] text-[#526480]">Độ chính xác</div>
            <div className="font-mono text-xl font-bold text-emerald-700 tabular-nums">{accuracy}%</div>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-[11px] text-[#526480]">Từ / phút (WPM)</div>
            <div className="font-mono text-xl font-bold text-[#0284C7] tabular-nums">{wpm}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-[11px] text-[#526480]">Thời gian</div>
            <div className="font-mono text-xl font-bold text-[#172B4D] tabular-nums">{elapsedSec}s</div>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-[11px] text-[#526480]">Tiến độ</div>
            <div className="font-mono text-xl font-bold text-[#172B4D] tabular-nums">
              {typedIdx}/{text.length}
            </div>
          </div>
        </div>

        {finished ? (
          <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-center space-y-3 animate-pop">
            <Trophy className="w-10 h-10 text-amber-500 mx-auto" />
            <h2 className="text-2xl font-bold text-[#172B4D]">Hoàn thành bài luyện gõ {course.label}!</h2>
            <p className="text-sm text-[#172B4D]">
              Tốc độ: <strong className="font-mono">{wpm}</strong> từ/phút · Độ chính xác: <strong className="font-mono">{accuracy}%</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => resetCourse(courseIdx)}
                className="px-4 py-2 rounded-xl border border-emerald-300 bg-white text-emerald-900 text-sm font-semibold"
              >
                Luyện lại bài này
              </button>
              <button
                type="button"
                onClick={() => {
                  playCorrect(soundEnabled);
                  resetCourse((courseIdx + 1) % COURSES.length);
                }}
                className="px-4 py-2 rounded-xl bg-[#059669] text-white text-sm font-semibold"
              >
                Sang bài tiếp theo
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Typing line */}
            <div
              className={`p-5 rounded-2xl border font-mono text-xl md:text-2xl tracking-wider leading-relaxed break-words select-none transition-colors ${
                wrongFlash ? 'bg-rose-50 border-rose-400' : 'bg-[#F8FAFC] border-[#DCE4EE]'
              }`}
            >
              {text.split('').map((ch, i) => {
                const isDone = i < typedIdx;
                const isCurrent = i === typedIdx;
                const display = ch === ' ' ? '␣' : ch;
                return (
                  <span
                    key={i}
                    className={
                      isDone
                        ? 'text-emerald-600'
                        : isCurrent
                          ? 'bg-[#0284C7] text-white px-1 rounded-md font-bold'
                          : 'text-[#64748B]'
                    }
                  >
                    {display}
                  </span>
                );
              })}
            </div>

            {/* Finger guide */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="inline-flex items-center gap-2 text-[#172B4D]">
                <span className={`w-3 h-3 rounded-full ${fingerInfo.color}`} />
                <span>
                  Phím cần gõ:{' '}
                  <strong className="font-mono text-[#0284C7]">
                    {targetChar === ' ' ? 'Space (Dấu cách)' : targetUpper}
                  </strong>{' '}
                  — <strong>{fingerInfo.finger}</strong>
                </span>
              </div>
              <span className="text-xs text-[#526480]">Gõ trên bàn phím thật hoặc bấm trực tiếp phím bên dưới</span>
            </div>

            {/* Interactive Virtual Keyboard */}
            <div className="bg-[#1E293B] p-3.5 md:p-4 rounded-2xl space-y-2 overflow-x-auto">
              {KEY_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5 min-w-[440px]" style={{ paddingLeft: `${rIdx * 18}px` }}>
                  {row.map((k) => {
                    const isTarget = targetUpper === k;
                    const isRidge = k === 'F' || k === 'J';
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handleKeyInput(k)}
                        className={`relative flex-1 h-11 rounded-lg font-mono text-sm font-bold border transition-transform active:scale-95 ${
                          isTarget
                            ? 'bg-sky-500 text-white border-white shadow-[0_0_12px_rgba(56,189,248,0.65)] scale-[1.04]'
                            : isRidge
                              ? 'bg-emerald-900/70 text-emerald-100 border-emerald-500/70 hover:bg-emerald-800'
                              : 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                        }`}
                      >
                        {k}
                        {isRidge && (
                          <span aria-hidden="true" className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-0.5 bg-white rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
              <div className="flex justify-center pt-1 min-w-[440px]">
                <button
                  type="button"
                  onClick={() => handleKeyInput(' ')}
                  className={`w-64 h-10 rounded-lg font-semibold text-xs border transition-transform active:scale-95 ${
                    targetChar === ' '
                      ? 'bg-amber-500 text-white border-white shadow-[0_0_12px_rgba(245,158,11,0.65)]'
                      : 'bg-slate-700 text-slate-200 border-slate-500 hover:bg-slate-600'
                  }`}
                >
                  Phím dấu cách (Space)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
