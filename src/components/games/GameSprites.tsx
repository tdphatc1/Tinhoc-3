/**
 * Custom storybook-style inline SVG illustrations for all 6 Tin học 3 mini games.
 * Designed to harmonize with the generated 16:9 game banners.
 */

export type ComputerPartId = 'monitor' | 'tower' | 'keyboard' | 'mouse' | 'speaker';

export function ComputerPartSprite({ part, size = 56 }: { part: ComputerPartId; size?: number }) {
  if (part === 'monitor') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="52" height="36" rx="6" fill="#0284C7" />
        <rect x="10" y="14" width="44" height="28" rx="3" fill="#E0F2FE" />
        <circle cx="24" cy="27" r="2.8" fill="#0F172A" />
        <circle cx="40" cy="27" r="2.8" fill="#0F172A" />
        <circle cx="25" cy="26" r="1" fill="#FFFFFF" />
        <circle cx="41" cy="26" r="1" fill="#FFFFFF" />
        <path d="M26 33.5C28.5 36.5 35.5 36.5 38 33.5" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="18" cy="32" rx="3.2" ry="1.8" fill="#FDA4AF" opacity="0.7" />
        <ellipse cx="46" cy="32" rx="3.2" ry="1.8" fill="#FDA4AF" opacity="0.7" />
        <rect x="27" y="46" width="10" height="6" fill="#0369A1" />
        <rect x="19" y="51" width="26" height="5" rx="2.5" fill="#0284C7" />
      </svg>
    );
  }
  if (part === 'tower') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="16" y="8" width="32" height="48" rx="6" fill="#334155" />
        <rect x="20" y="12" width="24" height="10" rx="2.5" fill="#475569" />
        <rect x="24" y="16" width="16" height="2.4" rx="1.2" fill="#94A3B8" />
        <circle cx="26" cy="31" r="2.6" fill="#FFFFFF" />
        <circle cx="38" cy="31" r="2.6" fill="#FFFFFF" />
        <circle cx="26" cy="31" r="1.2" fill="#0F172A" />
        <circle cx="38" cy="31" r="1.2" fill="#0F172A" />
        <path d="M27.5 37.5C29.5 39.8 34.5 39.8 36.5 37.5" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="32" cy="47" r="4" fill="#10B981" />
        <circle cx="32" cy="47" r="1.8" fill="#D1FAE5" />
        <circle cx="42" cy="47" r="1.6" fill="#FBBF24" />
      </svg>
    );
  }
  if (part === 'keyboard') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="5" y="19" width="54" height="28" rx="5" fill="#0F172A" />
        <rect x="8" y="22" width="48" height="22" rx="3" fill="#1E293B" />
        {[11, 18, 25, 32, 39, 46].map((x) => (
          <rect key={`r1-${x}`} x={x} y="25" width="5" height="4.5" rx="1" fill="#CBD5E1" />
        ))}
        {[11, 18, 25, 32, 39, 46].map((x) => (
          <rect
            key={`r2-${x}`}
            x={x}
            y="31.5"
            width="5"
            height="4.5"
            rx="1"
            fill={x === 25 || x === 32 ? '#34D399' : '#E2E8F0'}
          />
        ))}
        <rect x="19" y="38" width="26" height="4" rx="1.2" fill="#38BDF8" />
        <rect x="11" y="38" width="6" height="4" rx="1" fill="#94A3B8" />
        <rect x="47" y="38" width="6" height="4" rx="1" fill="#94A3B8" />
      </svg>
    );
  }
  if (part === 'mouse') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 6C32 10 38 11 38 16" stroke="#64748B" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="17" y="16" width="30" height="40" rx="15" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3" />
        <line x1="18" y1="32" x2="46" y2="32" stroke="#0284C7" strokeWidth="2.2" />
        <line x1="32" y1="16" x2="32" y2="32" stroke="#0284C7" strokeWidth="2.2" />
        <rect x="29.5" y="21" width="5" height="8" rx="2.5" fill="#F59E0B" />
        <circle cx="26" cy="41" r="2.2" fill="#0F172A" />
        <circle cx="38" cy="41" r="2.2" fill="#0F172A" />
        <path d="M27.5 46C29.5 48.2 34.5 48.2 36.5 46" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="14" y="10" width="28" height="44" rx="6" fill="#475569" />
      <circle cx="28" cy="22" r="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <circle cx="28" cy="22" r="2" fill="#38BDF8" />
      <circle cx="28" cy="40" r="9" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.2" />
      <circle cx="28" cy="40" r="4" fill="#F59E0B" />
      <path d="M47 22C51 26 51 38 47 42" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
      <path d="M52 17C58 24 58 40 52 47" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export type WarehouseItemId =
  | 'carot'
  | 'duahau'
  | 'manhinh'
  | 'nhan'
  | 'suhao'
  | 'chuot'
  | 'nho'
  | 'khoaitay'
  | 'banphim';

export function WarehouseItemSprite({ id, size = 84 }: { id: WarehouseItemId; size?: number }) {
  switch (id) {
    case 'carot':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M40 26C35 16 28 12 24 14C29 19 34 22 38 27" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 26C40 14 40 9 41 11" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <path d="M42 26C47 16 54 13 57 16C52 20 47 22 43 27" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
          <path d="M27 31C27 25 53 25 53 31L44 68C43 72 37 72 36 68L27 31Z" fill="#F97316" />
          <path d="M31 39H39M42 47H49M34 55H41" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="34" cy="36" rx="2.5" ry="6" fill="#FDBA74" opacity="0.65" />
        </svg>
      );
    case 'duahau':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M12 40C12 58 25 69 40 69C55 69 68 58 68 40Z" fill="#16A34A" />
          <path d="M17 40C17 54 27 63 40 63C53 63 63 54 63 40Z" fill="#DCFCE7" />
          <path d="M20 40C20 51 29 59 40 59C51 59 60 51 60 40Z" fill="#EF4444" />
          <ellipse cx="31" cy="46" rx="2" ry="3.2" fill="#1E293B" transform="rotate(-15 31 46)" />
          <ellipse cx="40" cy="49" rx="2" ry="3.2" fill="#1E293B" />
          <ellipse cx="49" cy="46" rx="2" ry="3.2" fill="#1E293B" transform="rotate(15 49 46)" />
          <ellipse cx="35" cy="54" rx="1.8" ry="2.6" fill="#1E293B" />
          <ellipse cx="45" cy="54" rx="1.8" ry="2.6" fill="#1E293B" />
          <path d="M12 40H68" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'nhan':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M40 16V28M40 20L27 36M40 22L53 38" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 18C50 10 60 12 62 19C54 22 46 22 42 18Z" fill="#22C55E" />
          <circle cx="26" cy="45" r="11" fill="#D97706" />
          <circle cx="23" cy="42" r="3" fill="#FDE68A" opacity="0.7" />
          <circle cx="53" cy="46" r="11" fill="#B45309" />
          <circle cx="50" cy="43" r="3" fill="#FCD34D" opacity="0.65" />
          <circle cx="40" cy="56" r="12" fill="#F59E0B" />
          <circle cx="36" cy="52" r="3.4" fill="#FEF3C7" opacity="0.75" />
          <circle cx="40" cy="56" r="2.2" fill="#92400E" opacity="0.25" />
        </svg>
      );
    case 'suhao':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M30 34C21 22 18 14 23 12C29 14 33 24 35 32" fill="#22C55E" />
          <path d="M40 32C37 17 39 10 43 11C48 14 47 23 44 33" fill="#16A34A" />
          <path d="M50 35C56 23 62 17 65 20C64 26 57 32 52 38" fill="#15803D" />
          <ellipse cx="40" cy="50" rx="22" ry="18" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
          <ellipse cx="33" cy="45" rx="6" ry="3.5" fill="#DCFCE7" opacity="0.8" transform="rotate(-18 33 45)" />
          <path d="M27 56C33 61 47 61 53 56" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'nho':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M40 12V24" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M41 18C48 11 58 13 58 20C51 23 45 22 41 18Z" fill="#22C55E" />
          {[
            [29, 32], [40, 32], [51, 32],
            [34, 43], [46, 43],
            [29, 54], [40, 54], [51, 54],
            [40, 65],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7.5" fill={i % 2 === 0 ? '#7C3AED' : '#8B5CF6'} stroke="#5B21B6" strokeWidth="1.2" />
              <circle cx={cx - 2.3} cy={cy - 2.3} r="2" fill="#DDD6FE" opacity="0.8" />
            </g>
          ))}
        </svg>
      );
    case 'khoaitay':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <ellipse cx="40" cy="44" rx="24" ry="18" fill="#D9A05B" transform="rotate(-12 40 44)" stroke="#92400E" strokeWidth="2.5" />
          <ellipse cx="33" cy="36" rx="8" ry="4" fill="#FDE68A" opacity="0.55" transform="rotate(-18 33 36)" />
          <circle cx="29" cy="47" r="2.2" fill="#92400E" opacity="0.6" />
          <circle cx="46" cy="41" r="2.6" fill="#92400E" opacity="0.6" />
          <circle cx="52" cy="50" r="2" fill="#92400E" opacity="0.6" />
          <circle cx="38" cy="54" r="1.8" fill="#92400E" opacity="0.55" />
        </svg>
      );
    case 'manhinh':
      return <ComputerPartSprite part="monitor" size={size} />;
    case 'chuot':
      return <ComputerPartSprite part="mouse" size={size} />;
    case 'banphim':
      return <ComputerPartSprite part="keyboard" size={size} />;
  }
}

export function FolderBinSprite({ id, size = 48 }: { id: 'rau-cu' | 'qua' | 'may-tinh'; size?: number }) {
  const palette =
    id === 'rau-cu'
      ? { back: '#15803D', front: '#22C55E', tab: '#4ADE80' }
      : id === 'qua'
        ? { back: '#C2410C', front: '#F59E0B', tab: '#FCD34D' }
        : { back: '#1D4ED8', front: '#3B82F6', tab: '#93C5FD' };
  return (
    <svg width={size} height={size} viewBox="0 0 64 56" fill="none" aria-hidden="true">
      <path d="M6 12C6 8.7 8.7 6 12 6H24L30 13H52C55.3 13 58 15.7 58 19V44C58 47.3 55.3 50 52 50H12C8.7 50 6 47.3 6 44V12Z" fill={palette.back} />
      <rect x="10" y="16" width="44" height="30" rx="5" fill={palette.front} />
      <rect x="12" y="11" width="16" height="5" rx="2.5" fill={palette.tab} />
      {id === 'rau-cu' && (
        <path d="M32 38C25 38 23 28 32 23C41 28 39 38 32 38ZM32 23V40" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {id === 'qua' && (
        <>
          <circle cx="32" cy="33" r="8" fill="#FEF3C7" />
          <path d="M32 25C35 20 39 21 38 25" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {id === 'may-tinh' && (
        <>
          <rect x="21" y="23" width="22" height="14" rx="2.5" fill="#EFF6FF" />
          <rect x="27" y="38" width="10" height="3" rx="1.5" fill="#EFF6FF" />
        </>
      )}
    </svg>
  );
}

export function InternetCardSprite({ idx, size = 76 }: { idx: number; size?: number }) {
  switch (idx) {
    case 0: // Thắt khăn quàng đỏ
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#EFF6FF" stroke="#BAE6FD" strokeWidth="3" />
          <path d="M16 32L40 46L64 32L56 26L40 35L24 26L16 32Z" fill="#EF4444" />
          <path d="M40 44L33 60L40 56L47 60L40 44Z" fill="#DC2626" />
          <polygon points="40,18 42.5,24 49,24.5 44,28.5 45.5,34.5 40,31 34.5,34.5 36,28.5 31,24.5 37.5,24" fill="#F59E0B" />
        </svg>
      );
    case 1: // Link lạ trúng điện thoại
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FEF2F2" stroke="#FECACA" strokeWidth="3" />
          <rect x="26" y="18" width="28" height="44" rx="5" fill="#334155" />
          <rect x="30" y="24" width="20" height="30" rx="2" fill="#FEE2E2" />
          <path d="M40 31L48 46H32L40 31Z" fill="#EF4444" />
          <rect x="38.8" y="36" width="2.4" height="5" rx="1.2" fill="#FFFFFF" />
          <circle cx="40" cy="43.5" r="1.4" fill="#FFFFFF" />
          <circle cx="58" cy="24" r="9" fill="#F59E0B" />
          <text x="58" y="28" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">!</text>
        </svg>
      );
    case 2: // Dự báo thời tiết
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="3" />
          <circle cx="32" cy="31" r="12" fill="#FBBF24" />
          <path d="M26 52H54C59 52 63 48 63 43C63 38.5 59.5 34.8 55 34.2C53.2 28 47.5 24 41 25C35.5 25.8 31 30 30 35.5C25.5 36.2 22 40 22 44.5C22 48.6 23.8 52 26 52Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
          <line x1="33" y1="58" x2="31" y2="63" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="43" y1="58" x2="41" y2="63" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="53" y1="58" x2="51" y2="63" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 3: // Video bạo lực
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="3" />
          <rect x="16" y="23" width="48" height="34" rx="6" fill="#475569" />
          <circle cx="40" cy="40" r="12" fill="#DC2626" />
          <line x1="31" y1="31" x2="49" y2="49" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="40" r="12" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );
    case 4: // Truyện cổ tích
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="3" />
          <path d="M18 26C26 22 36 24 40 29V58C35 53 26 51 18 55V26Z" fill="#0EA5E9" />
          <path d="M62 26C54 22 44 24 40 29V58C45 53 54 51 62 55V26Z" fill="#0284C7" />
          <path d="M22 33C28 31 33 32 36 35M22 41C28 39 33 40 36 43M44 35C47 32 52 31 58 33M44 43C47 40 52 39 58 41" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="40,14 42,19 47,19.5 43,23 44,28 40,25.5 36,28 37,23 33,19.5 38,19" fill="#F59E0B" />
        </svg>
      );
    case 5: // Người lạ xin ảnh thẻ học sinh
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="3" />
          <rect x="17" y="25" width="46" height="30" rx="5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.8" />
          <circle cx="30" cy="38" r="6" fill="#CBD5E1" />
          <path d="M22 50C24 45 36 45 38 50" fill="#94A3B8" />
          <rect x="42" y="33" width="14" height="4" rx="2" fill="#FDBA74" />
          <rect x="42" y="41" width="10" height="4" rx="2" fill="#FED7AA" />
          <circle cx="60" cy="24" r="9" fill="#DC2626" />
          <path d="M56.5 24H63.5M60 20.5V27.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" transform="rotate(45 60 24)" />
        </svg>
      );
    default: // Công thức làm bánh flan
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="3" />
          <ellipse cx="40" cy="56" rx="24" ry="7" fill="#E2E8F0" />
          <path d="M22 53L28 33H52L58 53C58 55 22 55 22 53Z" fill="#FCD34D" />
          <path d="M28 33C28 29 52 29 52 33L53 38C47 41 44 37 40 39C36 41 33 37 27 38L28 33Z" fill="#B45309" />
          <circle cx="33" cy="22" r="2.2" fill="#F59E0B" />
          <circle cx="47" cy="21" r="2" fill="#F59E0B" />
        </svg>
      );
  }
}

export function PrivacyCardSprite({ idx, size = 76 }: { idx: number; size?: number }) {
  switch (idx) {
    case 0: // Xin số điện thoại
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FEF2F2" stroke="#FECACA" strokeWidth="3" />
          <rect x="27" y="17" width="26" height="46" rx="5" fill="#1E293B" />
          <rect x="31" y="23" width="18" height="30" rx="2" fill="#FEF3C7" />
          <circle cx="40" cy="58" r="2" fill="#94A3B8" />
          <path d="M35 32C35 38 40 43 46 43L48 40L44 38L42 40C39 39 38 38 37 35L39 33L37 29L35 32Z" fill="#D97706" />
          <circle cx="57" cy="24" r="9" fill="#EF4444" />
          <path d="M53.5 24H60.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 1: // Bài thơ Tiếng Việt 3
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="3" />
          <rect x="22" y="18" width="36" height="44" rx="5" fill="#10B981" />
          <rect x="27" y="23" width="26" height="34" rx="3" fill="#FFFFFF" />
          <rect x="32" y="30" width="16" height="3" rx="1.5" fill="#059669" />
          <rect x="32" y="38" width="14" height="3" rx="1.5" fill="#6EE7B7" />
          <rect x="32" y="46" width="16" height="3" rx="1.5" fill="#6EE7B7" />
        </svg>
      );
    case 2: // Web lạ đòi mật khẩu
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="3" />
          <path d="M31 37V29C31 23.5 35 19 40 19C45 19 49 23.5 49 29V37" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          <rect x="24" y="35" width="32" height="26" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="40" cy="46" r="4" fill="#451A03" />
          <rect x="38.2" y="47" width="3.6" height="8" rx="1.8" fill="#451A03" />
        </svg>
      );
    case 3: // Loài hoa yêu thích trên lớp
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="3" />
          <path d="M40 42V62" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 54C32 54 29 49 30 45C35 45 39 49 40 54Z" fill="#22C55E" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="24"
              rx="6.5"
              ry="10"
              fill="#F472B6"
              transform={`rotate(${deg} 40 34)`}
            />
          ))}
          <circle cx="40" cy="34" r="7.5" fill="#FACC15" />
        </svg>
      );
    case 4: // Thẻ ngân hàng
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FEF2F2" stroke="#FECACA" strokeWidth="3" />
          <rect x="14" y="25" width="52" height="32" rx="6" fill="#1E40AF" />
          <rect x="14" y="32" width="52" height="7" fill="#0F172A" />
          <rect x="21" y="44" width="12" height="7" rx="1.5" fill="#FBBF24" />
          <rect x="38" y="46" width="21" height="3.5" rx="1.5" fill="#93C5FD" />
        </svg>
      );
    default: // Hỏi địa chỉ nhà
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="3" />
          <path d="M18 39L40 20L62 39" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="25" y="37" width="30" height="23" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <rect x="35" y="46" width="10" height="14" rx="2" fill="#F59E0B" />
          <circle cx="57" cy="24" r="9" fill="#DC2626" />
          <text x="57" y="28" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFFFFF">?</text>
        </svg>
      );
  }
}

export function ButterflyStageSprite({ stage, size = 56 }: { stage: string; size?: number }) {
  if (stage.startsWith('Trứng')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 42C16 20 40 12 56 20C50 44 28 54 10 42Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
        <path d="M14 40C28 32 42 26 52 22" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        <circle cx="28" cy="30" r="5" fill="#FEF9C3" stroke="#EAB308" strokeWidth="1.5" />
        <circle cx="38" cy="26" r="4.5" fill="#FEF9C3" stroke="#EAB308" strokeWidth="1.5" />
        <circle cx="34" cy="36" r="4.2" fill="#FEF9C3" stroke="#EAB308" strokeWidth="1.5" />
      </svg>
    );
  }
  if (stage.startsWith('Sâu')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="15" cy="40" r="7" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
        <circle cx="25" cy="36" r="7.5" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
        <circle cx="35" cy="38" r="7.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
        <circle cx="46" cy="32" r="9.5" fill="#84CC16" stroke="#15803D" strokeWidth="2" />
        <circle cx="49" cy="30" r="1.8" fill="#0F172A" />
        <path d="M46 35C47.5 36.5 50.5 36.5 52 35" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M43 23L40 16M49 23L53 16" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        <circle cx="40" cy="16" r="2" fill="#FACC15" />
        <circle cx="53" cy="16" r="2" fill="#FACC15" />
      </svg>
    );
  }
  if (stage.startsWith('Nhộng')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 14C24 18 42 18 54 14" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <line x1="32" y1="17" x2="32" y2="23" stroke="#92400E" strokeWidth="2.5" />
        <ellipse cx="32" cy="38" rx="11" ry="16" fill="#D97706" stroke="#92400E" strokeWidth="2.2" />
        <path d="M23 32C28 34 36 34 41 32M22 39C28 41 36 41 42 39M24 46C29 48 35 48 40 46" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <ellipse cx="20" cy="25" rx="13" ry="11" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" transform="rotate(-20 20 25)" />
      <ellipse cx="44" cy="25" rx="13" ry="11" fill="#A855F7" stroke="#6B21A8" strokeWidth="2" transform="rotate(20 44 25)" />
      <ellipse cx="22" cy="40" rx="10" ry="8.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" transform="rotate(15 22 40)" />
      <ellipse cx="42" cy="40" rx="10" ry="8.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" transform="rotate(-15 42 40)" />
      <circle cx="19" cy="24" r="4" fill="#FDE68A" />
      <circle cx="45" cy="24" r="4" fill="#FDE68A" />
      <ellipse cx="32" cy="34" rx="3.5" ry="14" fill="#312E81" />
      <circle cx="32" cy="18" r="3.5" fill="#312E81" />
      <path d="M30 15L25 8M34 15L39 8" stroke="#312E81" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function RobotSprite({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <line x1="32" y1="6" x2="32" y2="14" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="32,2 35,7 29,7" fill="#F59E0B" />
      <circle cx="32" cy="10" r="3.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
      <rect x="14" y="15" width="36" height="28" rx="9" fill="#10B981" stroke="#047857" strokeWidth="2.8" />
      <rect x="19" y="21" width="26" height="16" rx="5" fill="#064E3B" />
      <circle cx="26" cy="29" r="3.2" fill="#38BDF8" />
      <circle cx="38" cy="29" r="3.2" fill="#38BDF8" />
      <circle cx="27" cy="28" r="1.2" fill="#FFFFFF" />
      <circle cx="39" cy="28" r="1.2" fill="#FFFFFF" />
      <path d="M27.5 33C29.5 35 34.5 35 36.5 33" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="25" width="6" height="10" rx="3" fill="#059669" />
      <rect x="50" y="25" width="6" height="10" rx="3" fill="#059669" />
      <rect x="20" y="45" width="24" height="12" rx="4" fill="#059669" stroke="#047857" strokeWidth="2" />
      <circle cx="32" cy="51" r="3" fill="#FDE68A" />
    </svg>
  );
}

export function PuddleSprite({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M12 38C10 29 22 24 31 26C38 20 53 23 54 34C57 42 46 49 34 48C22 50 13 46 12 38Z"
        fill="#38BDF8"
        stroke="#0284C7"
        strokeWidth="2.5"
      />
      <ellipse cx="26" cy="34" rx="6" ry="2.5" fill="#E0F2FE" opacity="0.85" />
      <circle cx="44" cy="37" r="2.5" fill="#BAE6FD" />
      <path d="M32 14C32 14 37 20 37 23C37 26 34.8 28 32 28C29.2 28 27 26 27 23C27 20 32 14 32 14Z" fill="#0EA5E9" />
    </svg>
  );
}

export function GoalFlagSprite({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="17" y="10" width="4.5" height="44" rx="2" fill="#475569" />
      <ellipse cx="19" cy="54" rx="10" ry="3.5" fill="#94A3B8" />
      <path d="M21 12H50L44 23L50 34H21V12Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" strokeLinejoin="round" />
      <rect x="23" y="14" width="7" height="6" fill="#FFFFFF" />
      <rect x="30" y="20" width="7" height="6" fill="#FFFFFF" />
      <rect x="23" y="26" width="7" height="6" fill="#FFFFFF" />
      <rect x="37" y="14" width="6" height="6" fill="#FFFFFF" />
      <circle cx="19.2" cy="10" r="3.5" fill="#FACC15" />
    </svg>
  );
}

export function StorybookSprite({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M12 18C20 14 28 16 32 20V50C27 46 20 44 12 48V18Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
      <path d="M52 18C44 14 36 16 32 20V50C37 46 44 44 52 48V18Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
      <path d="M16 25H27M16 33H27M37 25H48M37 33H48" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="32,6 34,11 39,11.5 35.5,14.8 36.5,19.5 32,17 27.5,19.5 28.5,14.8 25,11.5 30,11" fill="#FACC15" />
    </svg>
  );
}
