import { useState } from 'react';
import { PhoneCall, ArrowRight, CheckCircle2 } from 'lucide-react';
import { playClick } from '../../utils/sound';

const CONDITIONS = [
  { id: 'rain', cond: 'trời mưa khi đi học', action: 'em mặc áo mưa hoặc mang ô để không bị ướt' },
  { id: 'red', cond: 'đèn giao thông màu đỏ', action: 'em dừng lại chờ đèn xanh mới sang đường' },
  { id: 'organic', cond: 'rác là hạt táo, vỏ chuối', action: 'em bỏ vào thùng Rác hữu cơ (màu xanh)' },
  { id: 'paper', cond: 'rác là giấy nháp, báo cũ', action: 'em bỏ vào thùng Giấy loại (màu vàng)' },
  { id: 'battery', cond: 'máy tính xách tay báo sắp hết pin', action: 'em báo người lớn cắm dây sạc' },
];

const EMERGENCY = [
  { num: '111', label: 'Bảo vệ trẻ em' },
  { num: '112', label: 'Tìm kiếm cứu nạn' },
  { num: '113', label: 'Cảnh sát' },
  { num: '114', label: 'Báo cháy' },
  { num: '115', label: 'Cấp cứu y tế' },
];

const MORNING_STEPS = ['Thức dậy', 'Vệ sinh cá nhân', 'Thay quần áo', 'Ăn sáng', 'Đi giày dép'];

interface Props {
  soundEnabled: boolean;
}

export function Topic6Interactive({ soundEnabled }: Props) {
  const [condIdx, setCondIdx] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0]);

  const activeCond = CONDITIONS[condIdx];

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-[#172B4D]">Xây câu điều kiện &quot;Nếu … thì …&quot; (Bài 15)</h3>
        <p className="text-sm text-[#526480] mt-0.5">Chọn một điều kiện trong đời sống để xem hành động phù hợp</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {CONDITIONS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setCondIdx(idx);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                condIdx === idx
                  ? 'bg-[#059669] text-white border-[#059669]'
                  : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE] hover:border-[#059669]'
              }`}
            >
              {c.cond}
            </button>
          ))}
        </div>

        <div className="mt-3 p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex flex-wrap items-center gap-2 text-sm text-[#172B4D] animate-pop">
          <span className="font-bold text-emerald-800">Nếu</span>
          <span className="font-semibold underline decoration-emerald-500 underline-offset-4">{activeCond.cond}</span>
          <ArrowRight className="w-4 h-4 text-emerald-700" />
          <span className="font-bold text-emerald-800">thì</span>
          <span className="font-semibold">{activeCond.action}.</span>
        </div>
      </div>

      <div className="pt-5 border-t border-[#DCE4EE] grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <h4 className="text-lg font-bold text-[#172B4D] mb-2">Các bước buổi sáng của An (Bài 14)</h4>
          <p className="text-xs text-[#526480] mb-3">Đánh dấu từng bước theo đúng thứ tự từ sáng tới lúc ra khỏi nhà</p>
          <div className="space-y-2">
            {MORNING_STEPS.map((st, idx) => {
              const done = checkedSteps.includes(idx);
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setCheckedSteps((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-colors ${
                    done ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold' : 'bg-[#F4F7FA] border-[#DCE4EE] text-[#172B4D]'
                  }`}
                >
                  <span className="font-mono text-xs w-6 text-center">{idx + 1}.</span>
                  <span className="flex-1">{st}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#172B4D] mb-2">Ghi nhớ 5 số điện thoại khẩn cấp</h4>
          <p className="text-xs text-[#526480] mb-3">Chỉ gọi khi thực sự có tình huống khẩn cấp (SGK trang 68)</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {EMERGENCY.map((em) => (
              <div
                key={em.num}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-[#DCE4EE] flex items-center justify-center text-[#059669] shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono font-bold text-base text-[#172B4D] tabular-nums">{em.num}</div>
                  <div className="text-xs text-[#526480]">{em.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
