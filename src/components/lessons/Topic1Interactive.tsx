import { useState } from 'react';
import { Monitor, Cpu, Keyboard, Mouse, Volume2, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { playClick } from '../../utils/sound';
import { ComputerPartId, ComputerPartSprite } from '../games/GameSprites';

interface Props {
  soundEnabled: boolean;
}

const FLOW_SCENARIOS = [
  {
    id: 'alarm',
    title: 'Chuông báo thức',
    input: 'Tiếng chuông reo "Reng reng..."',
    type: 'Dạng âm thanh',
    process: 'Bộ não hiểu: sắp đến giờ đi học!',
    decision: 'Thức dậy, vệ sinh cá nhân, ăn sáng và đi học.',
    emojiLabel: 'Đồng hồ báo thức',
  },
  {
    id: 'rain',
    title: 'Trời đổ mưa',
    input: 'Mắt nhìn thấy mây đen và giọt mưa rơi ngoài cửa sổ',
    type: 'Dạng hình ảnh',
    process: 'Bộ não nghĩ: ra ngoài không che sẽ bị ướt!',
    decision: 'Khoa đưa áo mưa cho mẹ trước khi mẹ đi làm.',
    emojiLabel: 'Mây mưa',
  },
  {
    id: 'tv',
    title: 'Bấm điều khiển TV',
    input: 'Nhấn phím số 3 (hoặc nói "Mở VTV3")',
    type: 'Chữ số / Âm thanh',
    process: 'Bộ phận xử lí bên trong ti vi đọc yêu cầu số 3.',
    decision: 'Ti vi chuyển sang hiển thị kênh VTV3.',
    emojiLabel: 'Ti vi thông minh',
  },
  {
    id: 'stove',
    title: 'Nút (+) trên bếp từ',
    input: 'Ngón tay chạm nút dấu cộng (+)',
    type: 'Tín hiệu điều khiển',
    process: 'Mạch xử lí của bếp từ nhận lệnh tăng nhiệt.',
    decision: 'Bếp tăng mức nhiệt nấu nhanh hơn.',
    emojiLabel: 'Bếp từ',
  },
];

const COMPUTER_PARTS = [
  {
    id: 'monitor',
    name: 'Màn hình',
    icon: Monitor,
    role: 'Hiển thị kết quả làm việc',
    detail: 'Giống như ti vi, màn hình cho em nhìn thấy chữ, hình ảnh, video và bài học từ máy tính.',
    tip: 'Ngồi cách màn hình 50 – 80 cm để bảo vệ mắt!',
  },
  {
    id: 'tower',
    name: 'Thân máy',
    icon: Cpu,
    role: 'Bộ não của máy tính',
    detail: 'Bên trong thân máy có bộ xử lí — nơi tiếp nhận, xử lí thông tin và điều khiển mọi hoạt động của máy tính.',
    tip: 'Không di chuyển thân máy khi đang bật điện.',
  },
  {
    id: 'keyboard',
    name: 'Bàn phím',
    icon: Keyboard,
    role: 'Nhập thông tin vào máy',
    detail: 'Gồm nhiều phím chữ, số và kí hiệu. Khi gõ các phím, em gửi tín hiệu vào máy tính.',
    tip: 'Vệ sinh bằng chổi phủi bụi, tuyệt đối không dùng khăn ướt.',
  },
  {
    id: 'mouse',
    name: 'Chuột máy tính',
    icon: Mouse,
    role: 'Điều khiển con trỏ chuột',
    detail: 'Có nút trái, nút phải và nút cuộn. Thực hiện 5 thao tác: di chuyển, nháy, nháy phải, nháy đúp, kéo thả.',
    tip: 'Tay phải cầm chuột: ngón trỏ nút trái, ngón giữa nút phải.',
  },
  {
    id: 'speaker',
    name: 'Loa',
    icon: Volume2,
    role: 'Phát âm thanh (thiết bị kèm theo)',
    detail: 'Không nằm trong 4 bộ phận cơ bản nhất, nhưng loa giúp em nghe nhạc, lời giảng và âm thanh video.',
    tip: 'Mở âm lượng vừa phải để bảo vệ thính giác.',
  },
];

const KEYBOARD_ROWS = [
  {
    id: 'num',
    label: 'Hàng phím số',
    keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    color: 'bg-sky-50 border-sky-200 text-sky-900',
    activeColor: 'bg-sky-600 border-sky-700 text-white',
    note: 'Chứa các chữ số từ 1 đến 0 và các dấu kí hiệu.',
  },
  {
    id: 'top',
    label: 'Hàng phím trên',
    keys: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    color: 'bg-amber-50 border-amber-200 text-amber-900',
    activeColor: 'bg-amber-600 border-amber-700 text-white',
    note: 'Vươn ngón tay từ hàng cơ sở lên để gõ rồi thu về ngay.',
  },
  {
    id: 'home',
    label: 'Hàng phím cơ sở',
    keys: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'],
    color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    activeColor: 'bg-emerald-600 border-emerald-700 text-white',
    note: 'Vị trí xuất phát của 8 ngón tay! Hai phím F và J có gờ nổi cho hai ngón trỏ.',
  },
  {
    id: 'bottom',
    label: 'Hàng phím dưới',
    keys: ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
    color: 'bg-violet-50 border-violet-200 text-violet-900',
    activeColor: 'bg-violet-600 border-violet-700 text-white',
    note: 'Đưa ngón tay phụ trách xuống gõ rồi quay về hàng cơ sở.',
  },
];

export function Topic1Interactive({ soundEnabled }: Props) {
  const [lab, setLab] = useState<'flow' | 'parts' | 'keyboard'>('flow');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedPart, setSelectedPart] = useState('monitor');
  const [selectedRow, setSelectedRow] = useState('home');

  const scenario = FLOW_SCENARIOS[scenarioIdx];
  const part = COMPUTER_PARTS.find((p) => p.id === selectedPart) ?? COMPUTER_PARTS[0];
  const activeRowObj = KEYBOARD_ROWS.find((r) => r.id === selectedRow) ?? KEYBOARD_ROWS[2];

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#DCE4EE]">
        <div>
          <h3 className="text-xl font-bold text-[#172B4D]">Phòng thực hành trực quan</h3>
          <p className="text-sm text-[#526480] mt-0.5">Chạm chọn từng mục để khám phá cách thông tin và máy tính hoạt động</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#F4F7FA] rounded-xl border border-[#DCE4EE]">
          {[
            { id: 'flow', label: 'Xử lí thông tin' },
            { id: 'parts', label: 'Bộ phận máy tính' },
            { id: 'keyboard', label: 'Bàn phím 10 ngón' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setLab(item.id as 'flow' | 'parts' | 'keyboard');
              }}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                lab === item.id ? 'bg-white text-[#0284C7] shadow-sm' : 'text-[#526480] hover:text-[#172B4D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {lab === 'flow' && (
        <div className="space-y-5 animate-pop">
          <div className="flex flex-wrap gap-2">
            {FLOW_SCENARIOS.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setScenarioIdx(i);
                }}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  scenarioIdx === i
                    ? 'bg-[#0284C7] text-white border-[#0284C7]'
                    : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE] hover:border-[#0284C7]'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-stretch">
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex flex-col justify-between">
              <div className="text-xs font-semibold text-sky-700">1. Thu nhận thông tin · {scenario.type}</div>
              <p className="text-sm font-medium text-[#172B4D] mt-2">{scenario.input}</p>
            </div>
            <div className="hidden md:flex items-center justify-center text-[#0284C7]">
              <ArrowRight className="w-5 h-5" />
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col justify-between">
              <div className="text-xs font-semibold text-amber-800">2. Xử lí thông tin</div>
              <p className="text-sm font-medium text-[#172B4D] mt-2">{scenario.process}</p>
            </div>
            <div className="hidden md:flex items-center justify-center text-[#059669]">
              <ArrowRight className="w-5 h-5" />
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between">
              <div className="text-xs font-semibold text-emerald-800">3. Quyết định / Hành động</div>
              <p className="text-sm font-medium text-[#172B4D] mt-2">{scenario.decision}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-[#172B4D]">
                <strong>NÊN:</strong> Hỏi người lớn khi bật/tắt máy, giữ khu vực máy sạch sẽ, sạc đầy pin trước khi dùng điện thoại/máy tính bảng.
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-sm text-[#172B4D]">
                <strong>KHÔNG NÊN:</strong> Tự cắm/rút dây điện, dùng khăn ướt lau máy, ăn uống cạnh máy tính hay vừa sạc vừa dùng.
              </div>
            </div>
          </div>
        </div>
      )}

      {lab === 'parts' && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 items-stretch animate-pop">
          <div className="bg-[#F4F7FA] border border-[#DCE4EE] rounded-2xl p-4 flex flex-col justify-center">
            <svg viewBox="0 0 460 260" className="w-full h-auto max-h-[260px]" role="img" aria-label="Sơ đồ máy tính để bàn tương tác">
              {/* Desk */}
              <rect x="20" y="218" width="420" height="14" rx="6" fill="#CBD5E1" />
              {/* Cables */}
              <path d="M180 185 C210 185, 220 150, 265 150" stroke="#64748B" strokeWidth="3" fill="none" />
              <path d="M170 205 C210 218, 250 180, 265 170" stroke="#64748B" strokeWidth="3" fill="none" />
              <path d="M372 206 C372 190, 340 185, 326 175" stroke="#64748B" strokeWidth="3" fill="none" />

              {/* Monitor */}
              <g
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedPart('monitor');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="60"
                  y="32"
                  width="180"
                  height="118"
                  rx="10"
                  fill={selectedPart === 'monitor' ? '#0284C7' : '#334155'}
                  stroke={selectedPart === 'monitor' ? '#0369A1' : '#1E293B'}
                  strokeWidth="3"
                />
                <rect x="70" y="42" width="160" height="94" rx="5" fill={selectedPart === 'monitor' ? '#E0F2FE' : '#BAE6FD'} />
                <text x="150" y="88" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700">
                  Màn hình
                </text>
                <text x="150" y="106" textAnchor="middle" fill="#0C4A6E" fontSize="11">
                  Hiển thị kết quả
                </text>
                <rect x="136" y="150" width="28" height="20" fill="#475569" />
                <rect x="115" y="168" width="70" height="8" rx="4" fill="#334155" />
              </g>

              {/* Tower */}
              <g
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedPart('tower');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="265"
                  y="36"
                  width="74"
                  height="178"
                  rx="10"
                  fill={selectedPart === 'tower' ? '#0284C7' : '#334155'}
                  stroke={selectedPart === 'tower' ? '#0369A1' : '#1E293B'}
                  strokeWidth="3"
                />
                <rect x="278" y="54" width="48" height="12" rx="3" fill="#CBD5E1" />
                <rect x="278" y="74" width="48" height="8" rx="3" fill="#94A3B8" />
                <circle cx="302" cy="146" r="10" fill={selectedPart === 'tower' ? '#FDE68A' : '#38BDF8'} />
                <text x="302" y="182" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  Thân máy
                </text>
              </g>

              {/* Speaker */}
              <g
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedPart('speaker');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="362"
                  y="92"
                  width="54"
                  height="88"
                  rx="8"
                  fill={selectedPart === 'speaker' ? '#0284C7' : '#475569'}
                  stroke={selectedPart === 'speaker' ? '#0369A1' : '#334155'}
                  strokeWidth="3"
                />
                <circle cx="389" cy="118" r="9" fill="#E2E8F0" />
                <circle cx="389" cy="148" r="15" fill="#1E293B" />
                <circle cx="389" cy="148" r="5" fill="#38BDF8" />
                <text x="389" y="173" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                  Loa
                </text>
              </g>

              {/* Keyboard */}
              <g
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedPart('keyboard');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="62"
                  y="188"
                  width="176"
                  height="28"
                  rx="6"
                  fill={selectedPart === 'keyboard' ? '#0284C7' : '#475569'}
                  stroke={selectedPart === 'keyboard' ? '#0369A1' : '#1E293B'}
                  strokeWidth="2.5"
                />
                <rect x="74" y="195" width="152" height="5" rx="2" fill="#E2E8F0" opacity="0.8" />
                <rect x="74" y="203" width="110" height="5" rx="2" fill="#E2E8F0" opacity="0.8" />
                <rect x="190" y="203" width="36" height="5" rx="2" fill="#FDE68A" />
              </g>

              {/* Mouse */}
              <g
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedPart('mouse');
                }}
                className="cursor-pointer"
              >
                <rect
                  x="356"
                  y="196"
                  width="42"
                  height="22"
                  rx="11"
                  fill={selectedPart === 'mouse' ? '#0284C7' : '#475569'}
                  stroke={selectedPart === 'mouse' ? '#0369A1' : '#1E293B'}
                  strokeWidth="2.5"
                />
                <line x1="377" y1="196" x2="377" y2="207" stroke="#E2E8F0" strokeWidth="2" />
              </g>
            </svg>
            <p className="text-xs text-center text-[#526480] mt-2">Bấm trực tiếp vào từng bộ phận trên hình để xem chức năng</p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {COMPUTER_PARTS.map((cp) => (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedPart(cp.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    selectedPart === cp.id
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-white text-[#172B4D] border-[#DCE4EE] hover:border-[#0284C7]'
                  }`}
                >
                  {cp.name}
                </button>
              ))}
            </div>
            <div className="p-5 rounded-2xl bg-[#EFF8FF] border border-[#BAE6FD] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 text-[#0369A1]">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#BAE6FD] flex items-center justify-center shrink-0">
                    <ComputerPartSprite part={part.id as ComputerPartId} size={52} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#172B4D]">{part.name}</h4>
                    <p className="text-xs font-semibold text-[#0284C7] mt-0.5">{part.role}</p>
                  </div>
                </div>
                <p className="text-sm text-[#172B4D] leading-relaxed mt-3.5">{part.detail}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#BAE6FD] text-xs font-medium text-[#0C4A6E]">
                Ghi nhớ: {part.tip}
              </div>
            </div>
          </div>
        </div>
      )}

      {lab === 'keyboard' && (
        <div className="space-y-4 animate-pop">
          <div className="flex flex-wrap gap-2">
            {KEYBOARD_ROWS.map((row) => (
              <button
                key={row.id}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedRow(row.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  selectedRow === row.id ? row.activeColor : 'bg-white border-[#DCE4EE] text-[#172B4D] hover:bg-[#F4F7FA]'
                }`}
              >
                {row.label}
              </button>
            ))}
          </div>

          <div className="bg-[#1E293B] p-4 rounded-2xl space-y-2 overflow-x-auto">
            {KEYBOARD_ROWS.map((row, rIdx) => {
              const isActive = row.id === selectedRow;
              return (
                <div
                  key={row.id}
                  className="flex gap-1.5 min-w-[460px]"
                  style={{ paddingLeft: `${rIdx * 16}px` }}
                >
                  {row.keys.map((key) => {
                    const isRidge = key === 'F' || key === 'J';
                    return (
                      <div
                        key={key}
                        className={`relative flex-1 h-11 rounded-lg flex items-center justify-center font-mono text-sm font-semibold border transition-all ${
                          isActive
                            ? isRidge
                              ? 'bg-emerald-500 text-white border-emerald-300 shadow-sm scale-[1.03]'
                              : 'bg-sky-500 text-white border-sky-300'
                            : isRidge
                              ? 'bg-emerald-900/70 text-emerald-200 border-emerald-500/60'
                              : 'bg-slate-700 text-slate-200 border-slate-600'
                        }`}
                      >
                        {key}
                        {isRidge && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1.5 w-3.5 h-0.5 rounded-full bg-white"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            <div className="flex justify-center pt-1 min-w-[460px]">
              <div className="w-64 h-10 rounded-lg bg-slate-700 border border-slate-500 flex items-center justify-center text-xs text-slate-200 font-medium">
                Phím dấu cách (Space) — 2 ngón cái
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-[#172B4D]">
            <strong>{activeRowObj.label}:</strong> {activeRowObj.note}
          </div>
        </div>
      )}
    </div>
  );
}
