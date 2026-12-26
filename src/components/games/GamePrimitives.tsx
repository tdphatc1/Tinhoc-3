import { useState, type CSSProperties, type ReactNode } from 'react';
import { Flame, Gamepad2, RotateCcw, Star, Trophy } from 'lucide-react';
import { TopicId } from '../../types';
import { GAME_BANNER_ALTS, GAME_BANNERS, GAME_FALLBACK_GRADIENTS } from '../../data/gameAssets';

interface GameBannerProps {
  topicId: TopicId;
  className?: string;
  aspectClass?: string;
  overlay?: ReactNode;
  imgClassName?: string;
}

export function GameBanner({
  topicId,
  className = '',
  aspectClass = 'aspect-video',
  overlay,
  imgClassName = 'object-cover',
}: GameBannerProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-gradient-to-br ${GAME_FALLBACK_GRADIENTS[topicId]} ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={GAME_BANNERS[topicId]}
          alt={GAME_BANNER_ALTS[topicId]}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-white/95 gap-2 p-4">
          <Gamepad2 className="w-10 h-10" />
          <span className="font-display font-bold text-sm">Mini Game Chủ đề {topicId}</span>
        </div>
      )}
      {overlay}
    </div>
  );
}

const CONFETTI_PIECES = [
  { left: '6%', color: '#F59E0B', delay: '0s', dur: '1.9s', size: 10, round: false },
  { left: '14%', color: '#0284C7', delay: '0.12s', dur: '2.1s', size: 9, round: true },
  { left: '22%', color: '#10B981', delay: '0.05s', dur: '1.8s', size: 11, round: false },
  { left: '31%', color: '#EC4899', delay: '0.22s', dur: '2.2s', size: 8, round: true },
  { left: '39%', color: '#8B5CF6', delay: '0.08s', dur: '2.0s', size: 10, round: false },
  { left: '47%', color: '#F59E0B', delay: '0.18s', dur: '1.95s', size: 9, round: true },
  { left: '55%', color: '#06B6D4', delay: '0.02s', dur: '2.15s', size: 11, round: false },
  { left: '63%', color: '#EF4444', delay: '0.25s', dur: '1.85s', size: 9, round: true },
  { left: '72%', color: '#10B981', delay: '0.14s', dur: '2.05s', size: 10, round: false },
  { left: '80%', color: '#F59E0B', delay: '0.06s', dur: '2.2s', size: 8, round: true },
  { left: '88%', color: '#3B82F6', delay: '0.19s', dur: '1.9s', size: 10, round: false },
  { left: '94%', color: '#EC4899', delay: '0.11s', dur: '2.1s', size: 9, round: true },
  { left: '18%', color: '#FACC15', delay: '0.32s', dur: '2.0s', size: 9, round: false },
  { left: '44%', color: '#34D399', delay: '0.36s', dur: '1.9s', size: 10, round: true },
  { left: '68%', color: '#A78BFA', delay: '0.28s', dur: '2.15s', size: 8, round: false },
  { left: '84%', color: '#38BDF8', delay: '0.35s', dur: '1.95s', size: 10, round: true },
];

export function ConfettiBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
      {CONFETTI_PIECES.map((p, i) => (
        <span
          key={i}
          className={`absolute top-0 animate-confetti ${p.round ? 'rounded-full' : 'rounded-sm'}`}
          style={
            {
              left: p.left,
              width: p.size,
              height: p.round ? p.size : p.size * 1.35,
              backgroundColor: p.color,
              '--confetti-delay': p.delay,
              '--confetti-dur': p.dur,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

interface GameHudProps {
  current: number;
  total: number;
  score: number;
  streak?: number;
  accentHex: string;
  label?: string;
  leftSlot?: ReactNode;
}

export function GameHud({ current, total, score, streak = 0, accentHex, label, leftSlot }: GameHudProps) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div className="space-y-2.5 pb-3.5 border-b border-[#DCE4EE]">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-3">
          {leftSlot}
          <span className="font-bold text-[#172B4D] tabular-nums">
            {label ?? `Thử thách ${Math.min(current, total)} / ${total}`}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 animate-bounce-in tabular-nums">
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
              Chuỗi x{streak}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-mono font-bold tabular-nums" style={{ color: accentHex }}>
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            {score} điểm
          </span>
        </div>
      </div>

      <div className="h-2.5 w-full rounded-full bg-[#E8EEF5] overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${pct}%`, backgroundColor: accentHex }}
        />
      </div>
    </div>
  );
}

interface GameVictoryCardProps {
  topicId: TopicId;
  title: string;
  score: number;
  maxScore?: number;
  bestStreak?: number;
  accentHex: string;
  buttonText?: string;
  message: string;
  onReplay: () => void;
}

export function GameVictoryCard({
  topicId,
  title,
  score,
  maxScore,
  bestStreak = 0,
  accentHex,
  buttonText = 'Chơi lại',
  message,
  onReplay,
}: GameVictoryCardProps) {
  const ratio = maxScore && maxScore > 0 ? score / maxScore : 1;
  const stars = ratio >= 0.8 ? 3 : ratio >= 0.45 ? 2 : 1;

  return (
    <div className="relative bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-bounce-in">
      <ConfettiBurst />
      <GameBanner
        topicId={topicId}
        aspectClass="aspect-[21/8]"
        overlay={<div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/15 to-transparent" />}
      />
      <div className="relative -mt-9 px-6 pb-8 text-center">
        <div
          className="w-16 h-16 rounded-2xl bg-white border-2 flex items-center justify-center mx-auto shadow-md"
          style={{ borderColor: accentHex }}
        >
          <Trophy className="w-8 h-8 text-amber-500 fill-amber-100" />
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-4" aria-label={`Đạt ${stars} trên 3 sao trò chơi`}>
          {[0, 1, 2].map((i) => (
            <Star
              key={i}
              className={`w-7 h-7 transition-transform ${
                i < stars
                  ? 'text-amber-500 fill-amber-400 animate-bounce-in'
                  : 'text-slate-200 fill-slate-100'
              }`}
            />
          ))}
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-2">{title}</h3>
        <div className="mt-2 font-mono text-4xl font-bold tabular-nums" style={{ color: accentHex }}>
          {score}
          {maxScore ? <span className="text-xl text-[#64748B]"> / {maxScore} điểm</span> : <span className="text-xl text-[#64748B]"> điểm</span>}
        </div>
        <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto">
          {message}
          {bestStreak >= 2 ? ` · Chuỗi đúng dài nhất: ${bestStreak} câu liền!` : ''}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity min-h-[46px]"
          style={{ backgroundColor: accentHex }}
        >
          <RotateCcw className="w-4 h-4" />
          {buttonText}
        </button>
      </div>
    </div>
  );
}
