import { useState } from 'react';
import { CheckCircle2, ShieldAlert, Play, Sparkles } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { InternetCardSprite } from './GameSprites';

const CARDS = [
  { text: 'Video hướng dẫn cách thắt khăn quàng đỏ đúng nghi thức Đội.', safe: true, note: 'Rất hữu ích cho học tập và sinh hoạt Đội!' },
  { text: 'Trang quảng cáo: "Bấm ngay vào link lạ để trúng điện thoại miễn phí!"', safe: false, note: 'Tin giả mạo dễ dẫn tới lừa đảo!' },
  { text: 'Dự báo thời tiết tuần tới để cả nhà chuẩn bị đi dã ngoại.', safe: true, note: 'Thông tin cập nhật thường xuyên và hữu ích.' },
  { text: 'Video trò chơi đánh nhau có hình ảnh đáng sợ, bạo lực.', safe: false, note: 'Nội dung bạo lực không phù hợp với học sinh tiểu học.' },
  { text: 'Trang kể chuyện cổ tích Việt Nam và trò chơi dân gian.', safe: true, note: 'Phù hợp, vui vẻ và bổ ích với lứa tuổi lớp 3.' },
  { text: 'Tin nhắn từ người lạ: "Gửi ảnh thẻ học sinh để nhận quà nhé!"', safe: false, note: 'Tuyệt đối không gửi thông tin cá nhân cho người lạ!' },
  { text: 'Công thức làm bánh flan đơn giản mẹ tìm cho cuối tuần.', safe: true, note: 'Thông tin đời sống thiết thực cho gia đình.' },
];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game2SafeInternet({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'over'>('title');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; bonus?: boolean } | null>(null);

  const card = CARDS[idx];

  const start = () => {
    playClick(soundEnabled);
    setIdx(0);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setPhase('playing');
  };

  const decide = (pickedSafe: boolean) => {
    if (feedback) return;
    const ok = pickedSafe === card.safe;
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
    setFeedback({ ok, text: `${ok ? 'Tuyệt vời!' : 'Cẩn thận nhé!'} ${card.note}`, bonus });

    window.setTimeout(() => {
      if (idx + 1 < CARDS.length) {
        setIdx((i) => i + 1);
        setFeedback(null);
      } else {
        setPhase('over');
        playVictory(soundEnabled);
        onFinish(nextScore);
      }
    }, 950);
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={2} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#0D9488]">Chủ đề 2 · Mạng máy tính và Internet</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Thuyền Trưởng Internet An Toàn</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Lái tàu vượt qua {CARDS.length} tình huống có hình minh họa trên Internet: chọn đúng thông tin <strong>Nên xem / Hữu ích</strong> hay cần <strong>Tránh xa / Hỏi người lớn</strong>!
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D9488] text-white font-bold hover:bg-[#0F766E] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Ra khơi ngay
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={2}
        title="Thuyền trưởng xuất sắc!"
        score={score}
        bestStreak={bestStreak}
        accentHex="#0D9488"
        message={`Em phân loại đúng ${correctCount}/${CARDS.length} tình huống và đã nhận sao Mini Game Chủ đề 2!`}
        onReplay={start}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-2xl mx-auto space-y-5">
      <GameHud
        current={idx + 1}
        total={CARDS.length}
        score={score}
        streak={streak}
        accentHex="#0D9488"
        label={`Hải trình ${idx + 1} / ${CARDS.length}`}
      />

      <div
        key={idx}
        className={`p-6 rounded-2xl border-2 text-center flex flex-col items-center gap-4 min-h-[190px] justify-center animate-pop transition-colors ${
          feedback
            ? feedback.ok
              ? 'bg-emerald-50 border-emerald-300'
              : 'bg-amber-50 border-amber-300 animate-shake'
            : 'bg-[#F0FDFA] border-[#99F6E4]'
        }`}
      >
        <div className="animate-float-soft">
          <InternetCardSprite idx={idx} size={86} />
        </div>
        <p className="text-lg sm:text-xl font-bold text-[#172B4D] leading-snug max-w-lg">{card.text}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          disabled={Boolean(feedback)}
          onClick={() => decide(true)}
          className="min-h-[64px] px-4 py-3.5 rounded-2xl border-2 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 hover:-translate-y-0.5 text-emerald-950 font-bold flex items-center justify-center gap-2 transition-all active:translate-y-0"
        >
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          Nên xem · Hữu ích
        </button>
        <button
          type="button"
          disabled={Boolean(feedback)}
          onClick={() => decide(false)}
          className="min-h-[64px] px-4 py-3.5 rounded-2xl border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 hover:-translate-y-0.5 text-rose-950 font-bold flex items-center justify-center gap-2 transition-all active:translate-y-0"
        >
          <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0" />
          Tránh xa · Hỏi người lớn
        </button>
      </div>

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
