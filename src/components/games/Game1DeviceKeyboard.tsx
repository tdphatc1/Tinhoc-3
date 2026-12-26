import { useEffect, useState } from 'react';
import { Keyboard, Play, Sparkles } from 'lucide-react';
import { playCorrect, playWrong, playVictory, playClick } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { ComputerPartId, ComputerPartSprite } from './GameSprites';

type Round =
  | { kind: 'part'; prompt: string; answer: ComputerPartId; explain: string }
  | { kind: 'key'; prompt: string; targetKey: string; fingerHint: string };

const ROUNDS: Round[] = [
  { kind: 'part', prompt: 'Bộ phận nào là "bộ não" điều khiển mọi hoạt động của máy tính?', answer: 'tower', explain: 'Thân máy chứa bộ xử lí — bộ não của máy tính!' },
  { kind: 'key', prompt: 'Đặt ngón trỏ trái lên phím có gờ bên trái của hàng phím cơ sở!', targetKey: 'F', fingerHint: 'Ngón trỏ trái · Có gờ nổi' },
  { kind: 'part', prompt: 'Bộ phận nào giúp em nhìn thấy bài học, hình ảnh và video?', answer: 'monitor', explain: 'Màn hình hiển thị kết quả làm việc của máy tính.' },
  { kind: 'key', prompt: 'Đặt ngón trỏ phải lên phím có gờ bên phải của hàng phím cơ sở!', targetKey: 'J', fingerHint: 'Ngón trỏ phải · Có gờ nổi' },
  { kind: 'part', prompt: 'Máy tính có đủ bộ phận cơ bản nhưng không nghe được tiếng nhạc. Cần lắp thêm gì?', answer: 'speaker', explain: 'Loa là thiết bị kèm theo dùng để phát âm thanh.' },
  { kind: 'key', prompt: 'Nhấn đúng phím ngoài cùng bên trái của hàng phím cơ sở!', targetKey: 'A', fingerHint: 'Ngón út trái' },
  { kind: 'part', prompt: 'Dùng bộ phận nào để thực hiện kéo thả biểu tượng trên màn hình nền?', answer: 'mouse', explain: 'Chuột máy tính giúp em điều khiển con trỏ và kéo thả dễ dàng.' },
  { kind: 'key', prompt: 'Nhấn phím chữ cái cuối cùng của hàng phím cơ sở (bên cạnh chữ K)!', targetKey: 'L', fingerHint: 'Ngón áp út phải' },
];

const PART_BUTTONS: { id: ComputerPartId; label: string }[] = [
  { id: 'monitor', label: 'Màn hình' },
  { id: 'tower', label: 'Thân máy' },
  { id: 'keyboard', label: 'Bàn phím' },
  { id: 'mouse', label: 'Chuột' },
  { id: 'speaker', label: 'Loa' },
];

const HOME_ROW = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game1DeviceKeyboard({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'over'>('title');
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; bonus?: boolean } | null>(null);

  const round = ROUNDS[roundIdx];

  const handleAnswer = (ok: boolean, choiceId: string, text: string) => {
    if (feedback) return;
    setPicked(choiceId);
    const nextStreak = ok ? streak + 1 : 0;
    const bonus = ok && nextStreak >= 2;
    const gained = ok ? (bonus ? 15 : 10) : 0;
    const nextScore = score + gained;
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    if (ok) {
      setCorrectCount((c) => c + 1);
      setScore(nextScore);
      playCorrect(soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
    setFeedback({ ok, text, bonus });

    window.setTimeout(() => {
      if (roundIdx + 1 < ROUNDS.length) {
        setRoundIdx((i) => i + 1);
        setPicked(null);
        setFeedback(null);
      } else {
        setPhase('over');
        playVictory(soundEnabled);
        onFinish(nextScore);
      }
    }, 950);
  };

  useEffect(() => {
    if (phase !== 'playing' || round.kind !== 'key' || feedback) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      if (HOME_ROW.includes(k)) {
        handleAnswer(
          k === round.targetKey,
          k,
          k === round.targetKey
            ? `Chuẩn xác! Em đã gõ đúng phím ${round.targetKey}.`
            : `Phím đúng là ${round.targetKey} (${round.fingerHint}).`
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const start = () => {
    playClick(soundEnabled);
    setRoundIdx(0);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setPicked(null);
    setFeedback(null);
    setPhase('playing');
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={1} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#0284C7]">Chủ đề 1 · Máy tính và em</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Thám Tử Thiết Bị &amp; Bàn Phím</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Vượt qua {ROUNDS.length} thử thách có hình minh họa sinh động: tìm đúng bộ phận máy tính và nhấn phím cơ sở thật nhanh để nhận thưởng chuỗi combo!
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0284C7] text-white font-bold hover:bg-[#0369A1] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Bắt đầu chơi ngay
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={1}
        title="Thám tử tài ba!"
        score={score}
        bestStreak={bestStreak}
        accentHex="#0284C7"
        message={`Em trả lời đúng ${correctCount}/${ROUNDS.length} thử thách và đã nhận sao Mini Game Chủ đề 1!`}
        onReplay={start}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
      <GameHud
        current={roundIdx + 1}
        total={ROUNDS.length}
        score={score}
        streak={streak}
        accentHex="#0284C7"
        label={`Thử thách ${roundIdx + 1} / ${ROUNDS.length}`}
      />

      <div key={roundIdx} className="text-center space-y-2 animate-pop">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
          <Keyboard className="w-4 h-4" />
          {round.kind === 'part' ? 'Chọn bộ phận máy tính' : 'Nhấn hoặc gõ phím thật'}
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#172B4D] leading-snug text-balance">{round.prompt}</h3>
      </div>

      {round.kind === 'part' ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {PART_BUTTONS.map((btn) => {
            const isPicked = picked === btn.id;
            const isAnswer = btn.id === round.answer;
            let stateStyle = 'border-[#DCE4EE] bg-[#F8FAFC] hover:bg-[#EFF8FF] hover:border-[#0284C7] hover:-translate-y-0.5';
            if (feedback && isAnswer) stateStyle = 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200';
            else if (feedback && isPicked && !isAnswer) stateStyle = 'border-rose-400 bg-rose-50 animate-shake';

            return (
              <button
                key={btn.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() =>
                  handleAnswer(
                    btn.id === round.answer,
                    btn.id,
                    btn.id === round.answer ? `Đúng rồi! ${round.explain}` : `Chưa đúng! ${round.explain}`
                  )
                }
                className={`p-3.5 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all min-h-[118px] justify-center ${stateStyle}`}
              >
                <div className="animate-float-soft">
                  <ComputerPartSprite part={btn.id} size={58} />
                </div>
                <span className="text-xs font-bold text-[#172B4D]">{btn.label}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center text-xs sm:text-sm font-semibold text-[#059669]">
            Gợi ý: {round.fingerHint} · Có thể bấm trên màn hình hoặc gõ bàn phím thật
          </div>
          <div className="bg-slate-900 p-4 sm:p-5 rounded-2xl flex gap-2 justify-center flex-wrap border border-slate-700">
            {HOME_ROW.map((k) => {
              const isRidge = k === 'F' || k === 'J';
              const isPicked = picked === k;
              const isAnswer = k === round.targetKey;
              let keyStyle = isRidge
                ? 'bg-emerald-600 text-white border-emerald-300 hover:bg-emerald-500'
                : 'bg-slate-700 text-slate-100 border-slate-500 hover:bg-sky-600';
              if (feedback && isAnswer) keyStyle = 'bg-emerald-500 text-white border-white ring-2 ring-emerald-300 scale-105';
              else if (feedback && isPicked && !isAnswer) keyStyle = 'bg-rose-500 text-white border-rose-200 animate-shake';

              return (
                <button
                  key={k}
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() =>
                    handleAnswer(
                      k === round.targetKey,
                      k,
                      k === round.targetKey
                        ? `Chuẩn xác! Em đã gõ đúng phím ${round.targetKey}.`
                        : `Phím đúng là ${round.targetKey} (${round.fingerHint}).`
                    )
                  }
                  className={`relative w-12 sm:w-14 h-14 sm:h-16 rounded-xl font-mono text-lg sm:text-xl font-bold border-b-4 border transition-all active:translate-y-0.5 ${keyStyle}`}
                >
                  {k}
                  {isRidge && <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-5 h-1 bg-white rounded-full" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-semibold text-center animate-bounce-in flex items-center justify-center gap-2 ${
            feedback.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {feedback.bonus && <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />}
          <span>
            {feedback.text}
            {feedback.bonus ? ' (+5 điểm thưởng chuỗi!)' : ''}
          </span>
        </div>
      )}
    </div>
  );
}
