import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { playClick } from '../../utils/sound';
import { ButterflyStageSprite } from '../games/GameSprites';
import { ApricotBlossomSprite } from './LessonVisualCards';

const SLIDES = [
  { title: 'HOA MAI', subtitle: 'Người trình bày: Cao Thu Trang · Lớp 3A', note: 'Trang 1: Nhập tiêu đề và tên người trình bày.' },
  { title: 'Đặc điểm Hoa Mai', subtitle: 'Hoa to: 3 cm – 5 cm · Cao: 100 cm – 125 cm', note: 'Trang 2: Dùng Insert → Picture để chèn ảnh minh hoạ.' },
  { title: 'Cảm ơn thầy cô và các bạn!', subtitle: 'Nhấn Esc để thoát chế độ trình chiếu (F5).', note: 'Trang 3: Vào File → Save để lưu bài trình chiếu.' },
];

const PLANETS = [
  { name: 'Thuỷ tinh', color: '#94A3B8', size: 18, fact: 'Gần Mặt Trời nhất và nhỏ nhất trong 8 hành tinh.' },
  { name: 'Kim tinh', color: '#F59E0B', size: 26, fact: 'Hành tinh SÁNG NHẤT và NÓNG NHẤT trong Hệ Mặt Trời!' },
  { name: 'Trái Đất', color: '#0284C7', size: 28, fact: 'Hành tinh xanh — ngôi nhà chung của loài người và sinh vật.' },
  { name: 'Hoả tinh', color: '#EA580C', size: 22, fact: 'Được gọi là Hành tinh Đỏ vì bề mặt phủ bụi sắt đỏ.' },
  { name: 'Mộc tinh', color: '#D97706', size: 40, fact: 'Hành tinh lớn nhất trong Hệ Mặt Trời.' },
  { name: 'Thổ tinh', color: '#CA8A04', size: 34, fact: 'Nổi tiếng với vành đai sáng đẹp tuyệt vời xung quanh.' },
  { name: 'Thiên Vương', color: '#06B6D4', size: 28, fact: 'Hành tinh màu xanh ngọc rất lạnh.' },
  { name: 'Hải Vương', color: '#2563EB', size: 27, fact: 'Xa Mặt Trời nhất và có những cơn gió rất mạnh.' },
];

const BUTTERFLY_STAGES = [
  { step: 1, vi: 'Trứng', en: 'Eggs', desc: 'Bướm mẹ đẻ những quả trứng nhỏ trên mặt lá.' },
  { step: 2, vi: 'Sâu bướm', en: 'Caterpillar', desc: 'Trứng nở thành sâu bướm ăn lá cây và lớn dần.' },
  { step: 3, vi: 'Nhộng', en: 'Pupa', desc: 'Sâu tạo kén nhộng nằm yên để biến đổi hình dạng.' },
  { step: 4, vi: 'Bướm', en: 'Butterfly', desc: 'Bướm xinh đẹp chui ra khỏi kén, vỗ cánh bay đi.' },
];

interface Props {
  soundEnabled: boolean;
}

export function Topic5Interactive({ soundEnabled }: Props) {
  const [tab, setTab] = useState<'slides' | 'solar' | 'butterfly'>('slides');
  const [slideIdx, setSlideIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [planetIdx, setPlanetIdx] = useState(1);
  const [stageIdx, setStageIdx] = useState(0);

  const slide = SLIDES[slideIdx];
  const planet = PLANETS[planetIdx];
  const stage = BUTTERFLY_STAGES[stageIdx];

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#DCE4EE]">
        <div>
          <h3 className="text-xl font-bold text-[#172B4D]">Xưởng Trình Chiếu &amp; Thế Giới Tự Nhiên</h3>
          <p className="text-sm text-[#526480]">Khám phá bài trình chiếu, Hệ Mặt Trời và vòng đời loài bướm</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#F4F7FA] rounded-xl border border-[#DCE4EE]">
          {[
            { id: 'slides', label: 'PowerPoint mini' },
            { id: 'solar', label: 'Hệ Mặt Trời' },
            { id: 'butterfly', label: 'Vòng đời bướm' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setTab(item.id as 'slides' | 'solar' | 'butterfly');
              }}
              className={`px-3 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                tab === item.id ? 'bg-white text-[#7C3AED] shadow-sm' : 'text-[#526480]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'slides' && (
        <div className="space-y-4 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-[#526480]">
              Trang {slideIdx + 1} / {SLIDES.length} · Phím tắt: F5 trình chiếu · ← → chuyển trang · Esc thoát
            </div>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setFullscreen((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#7C3AED] text-white hover:bg-[#6D28D9] whitespace-nowrap"
            >
              {fullscreen ? <X className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {fullscreen ? 'Thoát (Esc)' : 'Trình chiếu (F5)'}
            </button>
          </div>

          <div className={fullscreen ? 'bg-[#0F172A] p-6 rounded-2xl' : 'grid grid-cols-1 md:grid-cols-[150px_1fr] gap-4'}>
            {!fullscreen && (
              <div className="flex md:flex-col gap-2 overflow-x-auto">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      setSlideIdx(idx);
                    }}
                    className={`p-2.5 rounded-xl border text-left min-w-[120px] transition-colors ${
                      slideIdx === idx ? 'bg-[#F5F3FF] border-[#7C3AED]' : 'bg-[#F4F7FA] border-[#DCE4EE]'
                    }`}
                  >
                    <div className="text-[11px] font-mono text-[#526480]">Trang {idx + 1}</div>
                    <div className="text-xs font-bold text-[#172B4D] truncate mt-0.5">{s.title}</div>
                  </button>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-[#DDD6FE] bg-gradient-to-br from-[#FFFBEB] via-white to-[#F5F3FF] p-8 min-h-[210px] flex flex-col items-center justify-center text-center relative">
              <div className="text-2xl md:text-3xl font-display font-bold text-[#172B4D]">{slide.title}</div>
              <p className="text-sm text-[#526480] mt-2">{slide.subtitle}</p>
              {slideIdx === 1 && (
                <div className="mt-4 relative p-3 rounded-xl border-2 border-dashed border-[#7C3AED] bg-white inline-flex flex-col items-center gap-1">
                  {['-top-1.5 -left-1.5', '-top-1.5 left-1/2 -translate-x-1/2', '-top-1.5 -right-1.5', 'top-1/2 -translate-y-1/2 -left-1.5', 'top-1/2 -translate-y-1/2 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 left-1/2 -translate-x-1/2', '-bottom-1.5 -right-1.5'].map((pos) => (
                    <span key={pos} className={`absolute w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C3AED] ${pos}`} aria-hidden="true" />
                  ))}
                  <ApricotBlossomSprite size={92} />
                  <span className="text-[11px] font-semibold text-[#6D28D9]">Kéo nút tròn góc để phóng to / thu nhỏ ảnh</span>
                </div>
              )}
              <div className="flex items-center gap-2 mt-5">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSlideIdx((i) => Math.max(0, i - 1));
                  }}
                  className="p-2 rounded-lg bg-white border border-[#DCE4EE] disabled:opacity-40"
                  aria-label="Trang trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={slideIdx === SLIDES.length - 1}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1));
                  }}
                  className="p-2 rounded-lg bg-white border border-[#DCE4EE] disabled:opacity-40"
                  aria-label="Trang sau"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <p className="text-sm text-[#172B4D] bg-[#F5F3FF] border border-[#DDD6FE] rounded-xl px-4 py-3">{slide.note}</p>
        </div>
      )}

      {tab === 'solar' && (
        <div className="space-y-4 animate-pop">
          <div className="rounded-2xl bg-[#0F172A] p-5 overflow-x-auto">
            <div className="flex items-center justify-between gap-3 min-w-[560px]">
              <div className="w-16 h-16 rounded-full bg-amber-400 shrink-0 shadow-[0_0_24px_rgba(251,191,36,0.6)] flex items-center justify-center text-[10px] font-bold text-amber-950">
                Mặt Trời
              </div>
              {PLANETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setPlanetIdx(idx);
                  }}
                  className="flex flex-col items-center gap-2 group shrink-0"
                >
                  <span
                    className={`rounded-full transition-transform group-hover:scale-110 ${
                      planetIdx === idx ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0F172A]' : ''
                    }`}
                    style={{ width: p.size, height: p.size, backgroundColor: p.color }}
                  />
                  <span className={`text-[11px] font-semibold ${planetIdx === idx ? 'text-white' : 'text-slate-300'}`}>
                    {p.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-sm text-[#172B4D]">
            <strong>{planet.name}:</strong> {planet.fact}
          </div>
        </div>
      )}

      {tab === 'butterfly' && (
        <div className="space-y-4 animate-pop">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {BUTTERFLY_STAGES.map((st, idx) => (
              <button
                key={st.en}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setStageIdx(idx);
                }}
                className={`p-4 rounded-xl border text-center transition-colors flex flex-col items-center gap-1.5 ${
                  stageIdx === idx
                    ? 'bg-[#F5F3FF] border-[#7C3AED] text-[#4C1D95]'
                    : 'bg-[#F4F7FA] border-[#DCE4EE] text-[#172B4D] hover:bg-white'
                }`}
              >
                <div className="text-xs font-mono font-semibold text-[#526480]">Bước {st.step}</div>
                <ButterflyStageSprite stage={st.vi} size={62} />
                <div className="text-base font-bold mt-0.5">{st.vi}</div>
                <div className="text-xs text-[#526480]">{st.en}</div>
              </button>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#172B4D]">
            <strong>Giai đoạn {stage.step} — {stage.vi} ({stage.en}):</strong> {stage.desc}
          </div>
        </div>
      )}
    </div>
  );
}
