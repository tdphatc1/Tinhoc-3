import { useState } from 'react';
import { Play, GripHorizontal, Sparkles } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { FolderBinSprite, WarehouseItemId, WarehouseItemSprite } from './GameSprites';

interface WarehouseItem {
  id: WarehouseItemId;
  name: string;
  group: 'rau-cu' | 'qua' | 'may-tinh';
}

const ITEMS: WarehouseItem[] = [
  { id: 'carot', name: 'Cà rốt', group: 'rau-cu' },
  { id: 'duahau', name: 'Dưa hấu', group: 'qua' },
  { id: 'manhinh', name: 'Màn hình máy tính', group: 'may-tinh' },
  { id: 'nhan', name: 'Nhãn', group: 'qua' },
  { id: 'suhao', name: 'Su hào', group: 'rau-cu' },
  { id: 'chuot', name: 'Chuột máy tính', group: 'may-tinh' },
  { id: 'nho', name: 'Nho', group: 'qua' },
  { id: 'khoaitay', name: 'Khoai tây', group: 'rau-cu' },
  { id: 'banphim', name: 'Bàn phím', group: 'may-tinh' },
];

const BINS: { id: 'rau-cu' | 'qua' | 'may-tinh'; label: string; desc: string }[] = [
  { id: 'rau-cu', label: 'Thư mục: Rau củ', desc: 'Cà rốt, su hào, khoai tây...' },
  { id: 'qua', label: 'Thư mục: Trái cây', desc: 'Dưa hấu, nhãn, nho...' },
  { id: 'may-tinh', label: 'Thư mục: Máy tính', desc: 'Thiết bị Tin học' },
];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game3SmartStorage({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'over'>('title');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [binCounts, setBinCounts] = useState<Record<string, number>>({ 'rau-cu': 0, qua: 0, 'may-tinh': 0 });
  const [dragOverBin, setDragOverBin] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; bonus?: boolean } | null>(null);

  const item = ITEMS[idx];

  const start = () => {
    playClick(soundEnabled);
    setIdx(0);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setBinCounts({ 'rau-cu': 0, qua: 0, 'may-tinh': 0 });
    setDragOverBin(null);
    setFeedback(null);
    setPhase('playing');
  };

  const sortInto = (binId: string) => {
    if (feedback) return;
    setDragOverBin(null);
    const ok = binId === item.group;
    const nextStreak = ok ? streak + 1 : 0;
    const bonus = ok && nextStreak >= 2;
    const gained = ok ? (bonus ? 15 : 10) : 0;
    const nextScore = score + gained;
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setScore(nextScore);
    if (ok) {
      setCorrectCount((c) => c + 1);
      setBinCounts((prev) => ({ ...prev, [item.group]: (prev[item.group] || 0) + 1 }));
      playCorrect(soundEnabled);
    } else {
      playWrong(soundEnabled);
    }
    const correctBin = BINS.find((b) => b.id === item.group)!;
    setFeedback({
      ok,
      text: ok ? `Đúng ngăn rồi! "${item.name}" thuộc ${correctBin.label}.` : `Ôi nhầm rồi! "${item.name}" phải xếp vào ${correctBin.label}.`,
      bonus,
    });

    window.setTimeout(() => {
      if (idx + 1 < ITEMS.length) {
        setIdx((i) => i + 1);
        setFeedback(null);
      } else {
        setPhase('over');
        playVictory(soundEnabled);
        onFinish(nextScore);
      }
    }, 850);
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={3} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#2563EB]">Chủ đề 3 · Tổ chức lưu trữ, tìm kiếm</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Nhà Kho Thông Minh</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Kéo thả {ITEMS.length} món đồ minh họa xinh xắn vào đúng 3 thư mục (hoặc bấm trực tiếp vào thư mục) để căn phòng luôn gọn gàng, dễ tìm!
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] text-white font-bold hover:bg-[#1D4ED8] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Bắt đầu sắp xếp
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={3}
        title="Nhà kho đã gọn gàng!"
        score={score}
        bestStreak={bestStreak}
        accentHex="#2563EB"
        message={`Em xếp đúng ${correctCount}/${ITEMS.length} đồ vật và đã nhận sao Mini Game Chủ đề 3!`}
        onReplay={start}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-3xl mx-auto space-y-5">
      <GameHud
        current={idx + 1}
        total={ITEMS.length}
        score={score}
        streak={streak}
        accentHex="#2563EB"
        label={`Đồ vật ${idx + 1} / ${ITEMS.length}`}
      />

      <div
        key={idx}
        draggable={!feedback}
        onDragStart={(e) => {
          e.dataTransfer.setData('text/plain', item.group);
          e.dataTransfer.effectAllowed = 'move';
        }}
        className={`p-6 rounded-2xl border-2 border-dashed text-center cursor-grab active:cursor-grabbing flex flex-col items-center gap-2 animate-bounce-in transition-colors ${
          feedback
            ? feedback.ok
              ? 'bg-emerald-50 border-emerald-400'
              : 'bg-amber-50 border-amber-400 animate-shake'
            : 'bg-[#EFF6FF] border-[#60A5FA]'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] font-semibold">
          <GripHorizontal className="w-4 h-4" />
          Kéo món đồ thả vào thư mục (hoặc bấm vào thư mục bên dưới)
        </div>
        <div className="my-1 animate-float-soft">
          <WarehouseItemSprite id={item.id} size={92} />
        </div>
        <div className="text-2xl font-display font-bold text-[#172B4D]">{item.name}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {BINS.map((bin) => (
          <button
            key={bin.id}
            type="button"
            disabled={Boolean(feedback)}
            onClick={() => sortInto(bin.id)}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverBin(bin.id);
            }}
            onDragLeave={() => setDragOverBin(null)}
            onDrop={(e) => {
              e.preventDefault();
              sortInto(bin.id);
            }}
            className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1.5 min-h-[132px] justify-center ${
              dragOverBin === bin.id
                ? 'bg-[#DBEAFE] border-[#2563EB] scale-[1.03]'
                : 'border-[#DCE4EE] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#2563EB]'
            }`}
          >
            <FolderBinSprite id={bin.id} size={52} />
            <div className="font-bold text-sm text-[#172B4D]">{bin.label}</div>
            <div className="text-xs text-[#526480]">
              {bin.desc}
              {binCounts[bin.id] > 0 ? ` · Đã xếp: ${binCounts[bin.id]}` : ''}
            </div>
          </button>
        ))}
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
