import { useState } from 'react';
import { Star, Play, GripHorizontal, Sparkles } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { ButterflyStageSprite } from './GameSprites';

const CORRECT_ORDER = ['Trứng (Eggs)', 'Sâu bướm (Caterpillar)', 'Nhộng (Pupa)', 'Bướm (Butterfly)'];
const SHUFFLED_STAGES = ['Nhộng (Pupa)', 'Trứng (Eggs)', 'Bướm (Butterfly)', 'Sâu bướm (Caterpillar)'];

const STAR_SPOTS = [
  { x: 18, y: 28 },
  { x: 74, y: 30 },
  { x: 48, y: 62 },
  { x: 80, y: 74 },
  { x: 24, y: 72 },
];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game5MouseSpace({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'stars' | 'dblclick' | 'lifecycle' | 'over'>('title');
  const [starIdx, setStarIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [placed, setPlaced] = useState<(string | null)[]>([null, null, null, null]);
  const [dragStage, setDragStage] = useState<string | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [tip, setTip] = useState('');

  const totalSteps = STAR_SPOTS.length + 1 + CORRECT_ORDER.length;
  const completedSteps =
    phase === 'stars'
      ? starIdx
      : phase === 'dblclick'
        ? STAR_SPOTS.length
        : STAR_SPOTS.length + 1 + placed.filter(Boolean).length;

  const start = () => {
    playClick(soundEnabled);
    setStarIdx(0);
    setScore(0);
    setPlaced([null, null, null, null]);
    setDragStage(null);
    setDragOverSlot(null);
    setTip('');
    setPhase('stars');
  };

  const hitStar = () => {
    playCorrect(soundEnabled);
    setScore((s) => s + 10);
    if (starIdx + 1 < STAR_SPOTS.length) {
      setStarIdx((i) => i + 1);
    } else {
      setPhase('dblclick');
      setTip('Chặng 2: Nháy đúp chuột (2 lần nhanh) vào hành tinh Kim tinh phát sáng!');
    }
  };

  const tryPlaceAtSlot = (stage: string, slotIdx: number) => {
    setDragOverSlot(null);
    if (placed[slotIdx] !== null) return;
    if (CORRECT_ORDER[slotIdx] === stage) {
      playCorrect(soundEnabled);
      const next = [...placed];
      next[slotIdx] = stage;
      setPlaced(next);
      const nextScore = score + 10;
      setScore(nextScore);
      setTip(`Chính xác! Bước ${slotIdx + 1} là "${stage}".`);
      if (next.every((v) => v !== null)) {
        window.setTimeout(() => {
          playVictory(soundEnabled);
          setPhase('over');
          onFinish(nextScore);
        }, 550);
      }
    } else {
      playWrong(soundEnabled);
      setTip(`Chưa đúng vị trí rồi! "${stage}" không nằm ở Bước ${slotIdx + 1}. Thử lại nhé!`);
    }
  };

  const handleStageTap = (stage: string) => {
    const firstEmpty = placed.findIndex((v) => v === null);
    if (firstEmpty === -1) return;
    tryPlaceAtSlot(stage, firstEmpty);
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={5} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#7C3AED]">Chủ đề 5 · Ứng dụng tin học</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Vũ Trụ &amp; Chuột Thần Tốc</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Chinh phục 3 chặng du hành vũ trụ: <strong>1. Nháy chuột</strong> bắt 5 ngôi sao → <strong>2. Nháy đúp</strong> mở Kim tinh → <strong>3. Kéo thả</strong> ghép vòng đời loài bướm!
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#7C3AED] text-white font-bold hover:bg-[#6D28D9] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Khởi hành tên lửa
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={5}
        title="Phi hành gia chuột vàng!"
        score={score}
        maxScore={110}
        accentHex="#7C3AED"
        message="Em đã chinh phục cả 3 chặng vũ trụ và nhận ngôi sao Mini Game Chủ đề 5!"
        onReplay={start}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-3xl mx-auto space-y-4">
      <GameHud
        current={completedSteps}
        total={totalSteps}
        score={score}
        accentHex="#7C3AED"
        label={
          phase === 'stars'
            ? `Chặng 1/3: Bắt ngôi sao (${starIdx + 1}/${STAR_SPOTS.length})`
            : phase === 'dblclick'
              ? 'Chặng 2/3: Nháy đúp mở Kim tinh'
              : 'Chặng 3/3: Kéo thả vòng đời loài bướm'
        }
      />

      {phase === 'stars' && (
        <div className="relative rounded-2xl overflow-hidden border border-indigo-900">
          <GameBanner
            topicId={5}
            aspectClass="h-[290px]"
            imgClassName="object-cover scale-105"
            overlay={<div className="absolute inset-0 bg-slate-950/35" />}
          />
          <div className="absolute top-3 left-3 right-3 text-center text-xs sm:text-sm font-semibold text-white drop-shadow">
            Nháy chuột thật nhanh vào ngôi sao vàng đang tỏa sáng!
          </div>
          <button
            type="button"
            key={starIdx}
            onClick={hitStar}
            aria-label="Nháy vào ngôi sao"
            style={{ left: `${STAR_SPOTS[starIdx].x}%`, top: `${STAR_SPOTS[starIdx].y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-[0_0_28px_rgba(251,191,36,0.9)] hover:scale-110 transition-transform animate-bounce-in"
          >
            <span className="absolute inset-0 rounded-full border-2 border-amber-200 animate-pulse-ring" />
            <Star className="w-8 h-8 fill-amber-950 animate-twinkle" />
          </button>
        </div>
      )}

      {phase === 'dblclick' && (
        <div className="relative rounded-2xl overflow-hidden border border-indigo-900">
          <GameBanner
            topicId={5}
            aspectClass="h-[290px]"
            imgClassName="object-cover"
            overlay={<div className="absolute inset-0 bg-slate-950/50" />}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
            <p className="text-sm sm:text-base font-semibold text-white max-w-md drop-shadow">{tip}</p>
            <button
              type="button"
              onDoubleClick={() => {
                playCorrect(soundEnabled);
                setScore((s) => s + 20);
                setPhase('lifecycle');
                setTip('Kéo từng thẻ giai đoạn thả vào đúng ô Bước 1 → Bước 4 (hoặc bấm lần lượt theo thứ tự)!');
              }}
              onClick={() => setTip('Mẹo: Hãy NHÁY ĐÚP (bấm nhanh 2 lần liên tiếp) vào quả cầu Kim tinh nhé!')}
              className="relative w-32 h-32 rounded-full bg-gradient-to-br from-amber-200 via-orange-400 to-amber-700 text-white font-display text-lg font-bold shadow-[0_0_40px_rgba(251,191,36,0.75)] hover:scale-105 transition-transform flex flex-col items-center justify-center animate-float-soft border-2 border-amber-100/70"
            >
              <Sparkles className="w-5 h-5 mb-0.5 text-amber-100" />
              Kim tinh
            </button>
          </div>
        </div>
      )}

      {phase === 'lifecycle' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CORRECT_ORDER.map((_, sIdx) => (
              <div
                key={sIdx}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverSlot(sIdx);
                }}
                onDragLeave={() => setDragOverSlot(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  const st = e.dataTransfer.getData('text/plain') || dragStage;
                  if (st) tryPlaceAtSlot(st, sIdx);
                  setDragStage(null);
                }}
                className={`p-3 rounded-2xl border-2 border-dashed text-center min-h-[126px] flex flex-col items-center justify-center gap-1.5 transition-all ${
                  placed[sIdx]
                    ? 'border-emerald-400 bg-emerald-50 border-solid animate-bounce-in'
                    : dragOverSlot === sIdx
                      ? 'border-[#7C3AED] bg-[#EDE9FE] scale-[1.03]'
                      : 'border-[#A78BFA] bg-[#F5F3FF]'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-[#6D28D9]">Bước {sIdx + 1}</div>
                {placed[sIdx] ? (
                  <>
                    <ButterflyStageSprite stage={placed[sIdx]!} size={54} />
                    <div className="text-xs font-bold text-emerald-900 leading-tight">{placed[sIdx]}</div>
                  </>
                ) : (
                  <div className="text-xs font-medium text-[#7C3AED]/80 py-4">Thả hình vào đây</div>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {SHUFFLED_STAGES.map((st) => {
              const used = placed.includes(st);
              return (
                <button
                  key={st}
                  type="button"
                  draggable={!used}
                  disabled={used}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', st);
                    setDragStage(st);
                  }}
                  onClick={() => handleStageTap(st)}
                  className={`p-3 rounded-2xl border-2 text-xs font-bold min-h-[112px] flex flex-col items-center justify-center gap-1.5 transition-all ${
                    used
                      ? 'bg-[#F4F7FA] border-[#E2E8F0] text-[#94A3B8] opacity-45'
                      : 'bg-white border-[#DCE4EE] hover:border-[#7C3AED] hover:bg-[#F5F3FF] hover:-translate-y-0.5 text-[#172B4D] cursor-grab active:cursor-grabbing'
                  }`}
                >
                  {!used && <GripHorizontal className="w-3.5 h-3.5 text-[#7C3AED]" />}
                  <ButterflyStageSprite stage={st} size={52} />
                  <span className="leading-tight text-center">{st}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-center font-medium text-[#526480]">{tip}</p>
        </div>
      )}
    </div>
  );
}
