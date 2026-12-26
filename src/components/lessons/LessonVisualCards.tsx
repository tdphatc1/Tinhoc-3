import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { TopicId } from '../../types';
import { LESSON_ILLUSTRATIONS } from '../../data/lessonAssets';
import {
  ButterflyStageSprite,
  ComputerPartSprite,
  FolderBinSprite,
  GoalFlagSprite,
  RobotSprite,
  StorybookSprite,
} from '../games/GameSprites';

interface LessonIllustrationProps {
  topicId: TopicId;
  aspectClass?: string;
  className?: string;
  showCaption?: boolean;
  captionOverride?: string;
  imgClassName?: string;
}

export function LessonIllustration({
  topicId,
  aspectClass = 'aspect-video',
  className = '',
  showCaption = false,
  captionOverride,
  imgClassName = 'object-cover',
}: LessonIllustrationProps) {
  const [failed, setFailed] = useState(false);
  const meta = LESSON_ILLUSTRATIONS[topicId];

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className={`relative w-full overflow-hidden bg-gradient-to-br ${meta.gradient} ${aspectClass}`}>
        {!failed ? (
          <img
            src={meta.src}
            alt={meta.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className={`w-full h-full ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-white gap-2 p-4">
            <BookOpen className="w-10 h-10" />
            <span className="font-display font-bold text-sm">Hình minh họa Chủ đề {topicId}</span>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="text-xs text-[#526480] mt-2 leading-relaxed text-center">
          <strong className="text-[#172B4D]">Hình minh họa:</strong> {captionOverride ?? meta.caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Tailored cute inline SVG visual badge for each highlight item across Bài 1–16
 * so every text card in "Bài học trực quan" has a matching educational picture.
 */
export function LessonHighlightArt({ label, size = 56 }: { label: string; size?: number }) {
  const l = label.toLowerCase();

  // Topic 1: Information & devices & posture & keyboard
  if (l.includes('dạng chữ')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="10" fill="#EFF6FF" stroke="#38BDF8" strokeWidth="2.5" />
        <text x="20" y="34" fontSize="20" fontWeight="700" fill="#0284C7" fontFamily="sans-serif">A</text>
        <rect x="37" y="21" width="11" height="3.5" rx="1.75" fill="#0EA5E9" />
        <rect x="37" y="28" width="9" height="3.5" rx="1.75" fill="#7DD3FC" />
        <rect x="18" y="39" width="28" height="3.5" rx="1.75" fill="#0284C7" />
        <rect x="18" y="45" width="20" height="3.5" rx="1.75" fill="#7DD3FC" />
      </svg>
    );
  }
  if (l.includes('hình ảnh')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="8" y="12" width="48" height="40" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
        <circle cx="22" cy="25" r="5" fill="#F59E0B" />
        <path d="M12 46L26 31L36 41L44 33L52 46H12Z" fill="#10B981" />
      </svg>
    );
  }
  if (l.includes('âm thanh')) {
    return <ComputerPartSprite part="speaker" size={size} />;
  }
  if (l.includes('con người')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="#EFF8FF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="32" cy="25" r="9" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        <circle cx="29" cy="24" r="1.4" fill="#0F172A" />
        <circle cx="35" cy="24" r="1.4" fill="#0F172A" />
        <path d="M29 28C30.5 30 33.5 30 35 28" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M19 48C21 40 43 40 45 48" fill="#38BDF8" />
        <circle cx="48" cy="18" r="6" fill="#F59E0B" />
        <path d="M46 18L47.5 19.5L50.5 16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (l.includes('điều khiển từ xa')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="20" y="6" width="24" height="52" rx="7" fill="#334155" />
        <circle cx="32" cy="16" r="4" fill="#EF4444" />
        <rect x="25" y="25" width="5" height="4" rx="1" fill="#CBD5E1" />
        <rect x="34" y="25" width="5" height="4" rx="1" fill="#CBD5E1" />
        <rect x="25" y="33" width="5" height="4" rx="1" fill="#38BDF8" />
        <rect x="34" y="33" width="5" height="4" rx="1" fill="#CBD5E1" />
        <circle cx="32" cy="46" r="6" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
      </svg>
    );
  }
  if (l.includes('giọng nói')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="24" y="10" width="16" height="28" rx="8" fill="#0284C7" />
        <path d="M16 30C16 40 23 47 32 47C41 47 48 40 48 30" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="32" y1="47" x2="32" y2="55" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="22" y1="55" x2="42" y2="55" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="32" cy="21" r="2.2" fill="#BAE6FD" />
      </svg>
    );
  }
  if (l.includes('thân máy')) return <ComputerPartSprite part="tower" size={size} />;
  if (l.includes('màn hình')) return <ComputerPartSprite part="monitor" size={size} />;
  if (l.includes('bàn phím') || l.includes('phím có gờ') || l.includes('phân công ngón') || l.includes('phím trình chiếu')) {
    return <ComputerPartSprite part="keyboard" size={size} />;
  }
  if (l.includes('chuột') || l.includes('nút cuộn')) return <ComputerPartSprite part="mouse" size={size} />;
  if (l.includes('an toàn về điện') || l.includes('rủi ro')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 8L56 50H8L32 8Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
        <path d="M34 22L24 36H32L29 46L40 31H32L34 22Z" fill="#DC2626" />
      </svg>
    );
  }
  if (l.includes('tư thế')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="25" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
        <circle cx="24" cy="19" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
        <path d="M24 25V39H36" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="36" y1="39" x2="36" y2="49" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
        <rect x="40" y="25" width="12" height="10" rx="2" fill="#0284C7" />
        <line x1="16" y1="26" x2="16" y2="49" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (l.includes('tắt máy')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.8" />
        <path d="M22 23C16.5 28 16.5 38 22 43C27.5 48 36.5 48 42 43C47.5 38 47.5 28 42 23" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        <line x1="32" y1="15" x2="32" y2="30" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (l.includes('ngón cái')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="6" y="22" width="52" height="20" rx="6" fill="#0284C7" />
        <rect x="11" y="26" width="42" height="12" rx="3" fill="#E0F2FE" />
        <text x="32" y="35.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0369A1" fontFamily="monospace">SPACE</text>
      </svg>
    );
  }

  // Topic 2: Internet
  if (l.includes('tin tức') || l.includes('kho thông tin')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="14" stroke="#0D9488" strokeWidth="2.2" />
        <ellipse cx="32" cy="32" rx="6" ry="14" stroke="#14B8A6" strokeWidth="2" />
        <line x1="18" y1="32" x2="46" y2="32" stroke="#14B8A6" strokeWidth="2" />
      </svg>
    );
  }
  if (l.includes('an toàn & phù hợp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 8L52 16V31C52 44 43 52 32 56C21 52 12 44 12 31V16L32 8Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2.5" />
        <path d="M23 32L29 38L42 25" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Topic 3: Sorting & Folder tree
  if (l.includes('cửa hàng') || l.includes('góc học tập') || l.includes('phân loại dữ liệu')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <line x1="10" y1="25" x2="54" y2="25" stroke="#D97706" strokeWidth="2.5" />
        <line x1="10" y1="40" x2="54" y2="40" stroke="#D97706" strokeWidth="2.5" />
        <rect x="16" y="15" width="7" height="10" rx="1.5" fill="#EF4444" />
        <rect x="25" y="14" width="6" height="11" rx="1.5" fill="#0284C7" />
        <rect x="33" y="16" width="8" height="9" rx="1.5" fill="#10B981" />
        <rect x="17" y="29" width="12" height="11" rx="2" fill="#8B5CF6" />
        <rect x="32" y="30" width="14" height="10" rx="2" fill="#F59E0B" />
        <circle cx="24" cy="47" r="4.5" fill="#22C55E" />
        <circle cx="38" cy="47" r="4.5" fill="#F97316" />
      </svg>
    );
  }
  if (l.includes('tệp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M16 8H38L50 20V54C50 56 48 58 46 58H16C14 58 12 56 12 54V12C12 10 14 8 16 8Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <path d="M38 8V20H50" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="20" y="28" width="22" height="3.5" rx="1.75" fill="#60A5FA" />
        <rect x="20" y="36" width="22" height="3.5" rx="1.75" fill="#93C5FD" />
        <rect x="20" y="44" width="14" height="3.5" rx="1.75" fill="#60A5FA" />
      </svg>
    );
  }
  if (l.includes('thư mục') || l.includes('new folder') || l.includes('rename')) {
    return <FolderBinSprite id="qua" size={size} />;
  }
  if (l.includes('delete')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="18" y="20" width="28" height="34" rx="5" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.5" />
        <line x1="12" y1="18" x2="52" y2="18" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M26 18V12H38V18" stroke="#DC2626" strokeWidth="2.8" strokeLinejoin="round" />
        <line x1="27" y1="28" x2="27" y2="45" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="37" y1="28" x2="37" y2="45" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (l.includes('ổ đĩa')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="18" width="44" height="28" rx="6" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="16" y="24" width="22" height="10" rx="2" fill="#94A3B8" />
        <circle cx="45" cy="32" r="4" fill="#34D399" />
        <rect x="16" y="38" width="32" height="3" rx="1.5" fill="#CBD5E1" />
      </svg>
    );
  }

  // Topic 4: Privacy & USB
  if (l.includes('thông tin cá nhân')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M23 30V22C23 16.5 27 12 32 12C37 12 41 16.5 41 22V30" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="16" y="28" width="32" height="26" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
        <circle cx="32" cy="39" r="3.5" fill="#451A03" />
        <rect x="30.4" y="40" width="3.2" height="7" rx="1.6" fill="#451A03" />
      </svg>
    );
  }
  if (l.includes('cách trao đổi')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="20" y="24" width="24" height="30" rx="6" fill="#0284C7" stroke="#0369A1" strokeWidth="2.2" />
        <rect x="24" y="10" width="16" height="14" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <rect x="27" y="15" width="3" height="4" fill="#334155" />
        <rect x="34" y="15" width="3" height="4" fill="#334155" />
        <circle cx="32" cy="39" r="4" fill="#BAE6FD" />
      </svg>
    );
  }

  // Topic 5: Presentation & Nature
  if (l.includes('chèn') || l.includes('hoa') || l.includes('sửa lỗi')) {
    return <ApricotBlossomSprite size={size} />;
  }
  if (l.includes('hệ mặt trời') || l.includes('kim tinh')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#1E1B4B" />
        <ellipse cx="32" cy="32" rx="21" ry="9" stroke="#94A3B8" strokeWidth="1.8" transform="rotate(-18 32 32)" />
        <circle cx="32" cy="32" r="12" fill="#F59E0B" />
        <circle cx="28" cy="28" r="3" fill="#FEF08A" opacity="0.7" />
        <circle cx="48" cy="22" r="3.5" fill="#38BDF8" />
        <circle cx="15" cy="40" r="2.2" fill="#FDE047" />
      </svg>
    );
  }
  if (l.includes('vòng đời bướm')) {
    return <ButterflyStageSprite stage="Bướm" size={size} />;
  }

  // Topic 6: Steps, Conditions, Robot
  if (l.includes('buổi sáng') || l.includes('đánh răng')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="34" r="20" fill="#EFF6FF" stroke="#059669" strokeWidth="3" />
        <path d="M14 17L21 12M50 17L43 12" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        <line x1="32" y1="34" x2="32" y2="22" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        <line x1="32" y1="34" x2="41" y2="38" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="34" r="2.5" fill="#059669" />
      </svg>
    );
  }
  if (l.includes('rô-bốt') || l.includes('chỉ dẫn')) {
    return <RobotSprite size={size} />;
  }
  if (l.includes('giao thông')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="20" y="6" width="24" height="52" rx="8" fill="#1E293B" />
        <circle cx="32" cy="18" r="6" fill="#EF4444" />
        <circle cx="32" cy="32" r="6" fill="#F59E0B" />
        <circle cx="32" cy="46" r="6" fill="#22C55E" />
      </svg>
    );
  }
  if (l.includes('phân loại rác')) {
    return <FolderBinSprite id="rau-cu" size={size} />;
  }
  if (l.includes('khẩn cấp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.5" />
        <path d="M22 20C22 31 33 42 44 42L47 36L40 32L37 36C32 34 30 32 28 27L32 24L28 17L22 20Z" fill="#DC2626" />
      </svg>
    );
  }
  if (l.includes('không cần máy tính')) return <StorybookSprite size={size} />;
  if (l.includes('cần máy tính')) return <ComputerPartSprite part="monitor" size={size} />;

  return <GoalFlagSprite size={size} />;
}

export function ApricotBlossomSprite({ size = 84 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M8 72C30 60 54 48 92 22" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M40 54C46 42 52 34 62 24" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 64C18 54 19 46 25 46C29 52 29 59 22 64Z" fill="#22C55E" />
      <path d="M62 42C72 44 79 49 77 54C69 54 63 50 62 42Z" fill="#16A34A" />
      {[
        { cx: 52, cy: 48, r: 9 },
        { cx: 74, cy: 31, r: 7.5 },
        { cx: 34, cy: 42, r: 7 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.cx}, ${f.cy})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy={-f.r}
              rx={f.r * 0.62}
              ry={f.r * 0.9}
              fill="#FACC15"
              stroke="#EAB308"
              strokeWidth="1.2"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r={f.r * 0.45} fill="#EA580C" />
          <circle cx="-1" cy="-1" r={f.r * 0.18} fill="#FEF08A" />
        </g>
      ))}
    </svg>
  );
}
