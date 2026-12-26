interface CompanionAvatarProps {
  name: 'Minh' | 'An' | 'Khoa';
  size?: number;
}

export function CompanionAvatar({ name, size = 44 }: CompanionAvatarProps) {
  const palette = {
    Minh: { bg: '#E0F2FE', shirt: '#0284C7', hair: '#1E293B', cheek: '#FDA4AF' },
    An: { bg: '#FCE7F3', shirt: '#EC4899', hair: '#3B2F2F', cheek: '#F9A8D4' },
    Khoa: { bg: '#DCFCE7', shirt: '#059669', hair: '#27272A', cheek: '#FCA5A5' },
  }[name];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label={`Bạn ${name}`}
      className="shrink-0 rounded-full border border-[#DCE4EE]"
    >
      <rect width="64" height="64" rx="32" fill={palette.bg} />
      {/* Shoulders */}
      <path d="M12 64c2-13 10-20 20-20s18 7 20 20H12z" fill={palette.shirt} />
      <path d="M26 44l6 8 6-8" fill="#FFFFFF" />
      {/* Face */}
      <circle cx="32" cy="30" r="15" fill="#FDE6C4" />
      {/* Hair */}
      {name === 'An' ? (
        <>
          <circle cx="15" cy="24" r="6" fill={palette.hair} />
          <circle cx="49" cy="24" r="6" fill={palette.hair} />
          <circle cx="18" cy="21" r="2.2" fill="#EC4899" />
          <circle cx="46" cy="21" r="2.2" fill="#EC4899" />
          <path d="M17 29c0-9 6.7-16 15-16s15 7 15 16c-5-6-10-8-15-8s-10 2-15 8z" fill={palette.hair} />
        </>
      ) : (
        <path
          d={
            name === 'Minh'
              ? 'M16 28c0-10 7-17 16-17s16 7 16 17c-4-5-9-7-16-6-5 1-11 2-16 6z'
              : 'M17 29c-1-9 6-17 15-17s16 7 15 17c-3-6-9-9-15-8-6 1-11 3-15 8z'
          }
          fill={palette.hair}
        />
      )}
      {/* Eyes */}
      <circle cx="26.5" cy="31" r="2" fill="#1E293B" />
      <circle cx="37.5" cy="31" r="2" fill="#1E293B" />
      <circle cx="27.1" cy="30.3" r="0.6" fill="#FFFFFF" />
      <circle cx="38.1" cy="30.3" r="0.6" fill="#FFFFFF" />
      {/* Cheeks */}
      <ellipse cx="22.5" cy="35" rx="2.8" ry="1.6" fill={palette.cheek} opacity="0.55" />
      <ellipse cx="41.5" cy="35" rx="2.8" ry="1.6" fill={palette.cheek} opacity="0.55" />
      {/* Smile */}
      <path d="M27.5 36.2c1.5 2 7.5 2 9 0" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
