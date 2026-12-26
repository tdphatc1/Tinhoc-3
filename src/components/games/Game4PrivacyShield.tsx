import { useState } from 'react';
import { Lock, Share2, Heart, Play, Sparkles } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { PrivacyCardSprite } from './GameSprites';

const REQUESTS = [
  { text: 'Người lạ trong game nhắn: "Gửi số điện thoại của mẹ để tớ kết bạn nhé!"', keepSecret: true, note: 'Số điện thoại gia đình là thông tin bí mật, không gửi cho người lạ.' },
  { text: 'Bạn cùng lớp hỏi: "Cậu thích bài thơ nào nhất trong sách Tiếng Việt 3?"', keepSecret: false, note: 'Chia sẻ sở thích đọc thơ rất vui và hoàn toàn an toàn.' },
  { text: 'Một trang web hiện ra: "Nhập mật khẩu tài khoản để nhận hộp quà bí ẩn!"', keepSecret: true, note: 'Tuyệt đối không nhập mật khẩu vào trang web lạ.' },
  { text: 'Cô giáo dặn trên lớp: "Con kể cho cả lớp nghe một loài hoa con yêu thích."', keepSecret: false, note: 'Thông tin học tập chung trên lớp rất an toàn để chia sẻ.' },
  { text: 'Tin nhắn email lạ: "Gửi ảnh chụp mặt trước thẻ ngân hàng của bố bạn."', keepSecret: true, note: 'Thông tin ngân hàng tuyệt đối giữ bí mật và báo ngay cho bố mẹ.' },
  { text: 'Người mới quen trên mạng hỏi: "Nhà bạn ở số mấy, bố mẹ đi làm mấy giờ về?"', keepSecret: true, note: 'Không bao giờ tiết lộ địa chỉ nhà và giờ vắng nhà cho người lạ!' },
];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game4PrivacyShield({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'over'>('title');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; bonus?: boolean } | null>(null);

  const req = REQUESTS[idx];

  const start = () => {
    playClick(soundEnabled);
    setIdx(0);
    setScore(0);
    setCorrectCount(0);
    setHearts(3);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setPhase('playing');
  };

  const handleChoice = (keepSecret: boolean) => {
    if (feedback) return;
    const ok = keepSecret === req.keepSecret;
    const nextStreak = ok ? streak + 1 : 0;
    const bonus = ok && nextStreak >= 2;
    const gained = ok ? (bonus ? 15 : 10) : 0;
    const nextScore = score + gained;
    const nextHearts = ok ? hearts : Math.max(0, hearts - 1);
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setScore(nextScore);
    setHearts(nextHearts);
    if (ok) {
      setCorrectCount((c) => c + 1);
      playCorrect(soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
    setFeedback({ ok, text: `${ok ? 'Lá chắn vững vàng!' : 'Mất 1 tim lá chắn!'} ${req.note}`, bonus });

    window.setTimeout(() => {
      if (nextHearts === 0 || idx + 1 >= REQUESTS.length) {
        setPhase('over');
        playVictory(soundEnabled);
        onFinish(nextScore);
      } else {
        setIdx((i) => i + 1);
        setFeedback(null);
      }
    }, 950);
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={4} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#D97706]">Chủ đề 4 · Đạo đức, pháp luật và văn hoá</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Hiệp Sĩ Bảo Vệ Mật Khẩu</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Em có 3 trái tim lá chắn bảo vệ gia đình. Quan sát hình minh họa từng tình huống và chọn đúng <strong>Giữ bí mật</strong> hay <strong>An toàn chia sẻ</strong>!
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D97706] text-white font-bold hover:bg-[#B45309] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Bắt đầu bảo vệ
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={4}
        title={hearts > 0 ? 'Bảo vệ pháo đài thành công!' : 'Cố gắng hơn ở lượt sau nhé!'}
        score={score}
        bestStreak={bestStreak}
        accentHex="#D97706"
        message={`Em xử lý đúng ${correctCount}/${REQUESTS.length} tình huống (còn ${hearts}/3 tim) và đã nhận sao Mini Game Chủ đề 4!`}
        onReplay={start}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-2xl mx-auto space-y-5">
      <GameHud
        current={idx + 1}
        total={REQUESTS.length}
        score={score}
        streak={streak}
        accentHex="#D97706"
        label={`Tình huống ${idx + 1} / ${REQUESTS.length}`}
        leftSlot={
          <div className="flex items-center gap-1" aria-label={`Còn ${hearts} trên 3 tim`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-5 h-5 transition-transform ${
                  i < hearts ? 'text-rose-500 fill-rose-500 scale-100' : 'text-slate-200 fill-slate-200 scale-90'
                }`}
              />
            ))}
          </div>
        }
      />

      <div
        key={idx}
        className={`p-6 rounded-2xl border-2 text-center flex flex-col items-center gap-4 min-h-[190px] justify-center animate-pop transition-colors ${
          feedback
            ? feedback.ok
              ? 'bg-emerald-50 border-emerald-300'
              : 'bg-rose-50 border-rose-300 animate-shake'
            : 'bg-[#FFFBEB] border-[#FDE68A]'
        }`}
      >
        <div className="animate-float-soft">
          <PrivacyCardSprite idx={idx} size={86} />
        </div>
        <p className="text-lg sm:text-xl font-bold text-[#172B4D] leading-snug max-w-lg">{req.text}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          disabled={Boolean(feedback)}
          onClick={() => handleChoice(true)}
          className="min-h-[64px] px-4 py-3.5 rounded-2xl border-2 border-amber-400 bg-amber-50 hover:bg-amber-100 hover:-translate-y-0.5 text-amber-950 font-bold flex items-center justify-center gap-2 transition-all active:translate-y-0"
        >
          <Lock className="w-5 h-5 text-amber-700 shrink-0" />
          Giữ bí mật · Từ chối
        </button>
        <button
          type="button"
          disabled={Boolean(feedback)}
          onClick={() => handleChoice(false)}
          className="min-h-[64px] px-4 py-3.5 rounded-2xl border-2 border-emerald-400 bg-emerald-50 hover:bg-emerald-100 hover:-translate-y-0.5 text-emerald-950 font-bold flex items-center justify-center gap-2 transition-all active:translate-y-0"
        >
          <Share2 className="w-5 h-5 text-emerald-700 shrink-0" />
          An toàn chia sẻ
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-semibold text-center animate-bounce-in flex items-center justify-center gap-2 ${
            feedback.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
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
