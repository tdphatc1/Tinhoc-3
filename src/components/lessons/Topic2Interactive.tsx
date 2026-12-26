import { useState } from 'react';
import { CloudRain, Sun, CheckCircle2, ShieldAlert } from 'lucide-react';
import { playClick } from '../../utils/sound';

interface Props {
  soundEnabled: boolean;
}

const FORECAST = [
  { day: 'Thứ Hai', temp: '22° – 26°', rain: true, desc: 'Có mây, mưa rào và dông' },
  { day: 'Thứ Ba', temp: '26° – 30°', rain: false, desc: 'Ít mây, trời nắng đẹp' },
  { day: 'Thứ Tư', temp: '24° – 28°', rain: true, desc: 'Có mây, mưa rào và dông' },
  { day: 'Thứ Năm', temp: '23° – 27°', rain: true, desc: 'Có mây, mưa rào' },
  { day: 'Thứ Sáu', temp: '22° – 26°', rain: true, desc: 'Có mây, mưa rào và dông' },
];

const WEB_SAMPLES = [
  {
    id: 'scarf',
    title: 'Video: Cách thắt khăn quàng đỏ đúng nghi thức Đội',
    safe: true,
    reason: 'Hữu ích, phù hợp lứa tuổi — giúp bạn An chuẩn bị cho lễ Kết nạp Đội viên.',
  },
  {
    id: 'folk',
    title: 'Trang trò chơi dân gian Việt Nam (ô ăn quan, kéo co)',
    safe: true,
    reason: 'Vui vẻ, bổ ích và phù hợp với học sinh tiểu học.',
  },
  {
    id: 'scary',
    title: 'Video có cảnh đánh nhau, hù doạ và hình ảnh bạo lực',
    safe: false,
    reason: 'Không phù hợp lứa tuổi — gây lo lắng, sợ hãi. Hãy đóng lại và báo người lớn!',
  },
  {
    id: 'fake',
    title: 'Trang quảng cáo: "Bấm vào đây để nhận miễn phí 10 triệu!"',
    safe: false,
    reason: 'Thông tin không đáng tin cậy, có thể lừa đảo — cần hỏi bố mẹ ngay.',
  },
];

export function Topic2Interactive({ soundEnabled }: Props) {
  const [selectedDay, setSelectedDay] = useState(0);
  const [choice, setChoice] = useState<'inside' | 'outside' | null>(null);
  const [selectedSite, setSelectedSite] = useState(WEB_SAMPLES[0].id);

  const day = FORECAST[selectedDay];
  const site = WEB_SAMPLES.find((s) => s.id === selectedSite) ?? WEB_SAMPLES[0];

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-[#172B4D]">Mô phỏng: Dự báo thời tiết trên Internet</h3>
        <p className="text-sm text-[#526480] mt-0.5">
          Tình huống của An (SGK trang 32): Xem thời tiết để quyết định tổ chức Lễ Kết nạp Đội viên ở trong lớp hay ngoài sân trường.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-4">
          {FORECAST.map((item, idx) => (
            <button
              key={item.day}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setSelectedDay(idx);
                setChoice(null);
              }}
              className={`p-3 rounded-xl border text-center transition-colors ${
                selectedDay === idx
                  ? 'bg-[#F0FDFA] border-[#0D9488] text-[#115E59]'
                  : 'bg-[#F4F7FA] border-[#DCE4EE] text-[#172B4D] hover:border-[#0D9488]'
              }`}
            >
              <div className="text-xs font-bold">{item.day}</div>
              <div className="flex justify-center my-2">
                {item.rain ? (
                  <CloudRain className="w-6 h-6 text-sky-600" />
                ) : (
                  <Sun className="w-6 h-6 text-amber-500" />
                )}
              </div>
              <div className="text-xs font-mono tabular-nums font-semibold">{item.temp}</div>
            </button>
          ))}
        </div>

        <div className="mt-3 p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-[#172B4D]">
            <strong>{day.day}:</strong> {day.desc} ({day.temp}). Nên tổ chức ở đâu?
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setChoice('inside');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                choice === 'inside'
                  ? 'bg-[#0D9488] text-white border-[#0D9488]'
                  : 'bg-white text-[#172B4D] border-[#DCE4EE]'
              }`}
            >
              Trong lớp học
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setChoice('outside');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                choice === 'outside'
                  ? 'bg-[#0D9488] text-white border-[#0D9488]'
                  : 'bg-white text-[#172B4D] border-[#DCE4EE]'
              }`}
            >
              Ngoài sân trường
            </button>
          </div>
        </div>

        {choice && (
          <div
            className={`mt-2.5 p-3.5 rounded-xl text-sm border animate-pop ${
              (day.rain && choice === 'inside') || (!day.rain && choice === 'outside')
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {(day.rain && choice === 'inside') || (!day.rain && choice === 'outside')
              ? `Đúng rồi! Vì ${day.day} ${day.rain ? 'có mưa dông nên tổ chức trong lớp học rất an toàn.' : 'ít mây trời nắng nên có thể tổ chức ngoài sân trường.'}`
              : `Hãy xem lại biểu tượng thời tiết nhé: ${day.day} ${day.rain ? 'có mưa dông, nếu đứng ngoài sân sẽ bị ướt đấy!' : 'trời nắng đẹp, ngoài sân trường sẽ rất thoáng mát.'}`}
          </div>
        )}
      </div>

      <div className="pt-5 border-t border-[#DCE4EE]">
        <h4 className="text-lg font-bold text-[#172B4D]">Bộ lọc thông tin phù hợp với lứa tuổi</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-3">
          {WEB_SAMPLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setSelectedSite(item.id);
              }}
              className={`p-3.5 rounded-xl border text-left transition-colors flex items-start gap-2.5 ${
                selectedSite === item.id
                  ? item.safe
                    ? 'bg-emerald-50 border-emerald-400'
                    : 'bg-rose-50 border-rose-400'
                  : 'bg-[#F4F7FA] border-[#DCE4EE] hover:bg-white'
              }`}
            >
              {item.safe ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span className="text-sm font-medium text-[#172B4D]">{item.title}</span>
            </button>
          ))}
        </div>
        <div
          className={`mt-3 p-3.5 rounded-xl text-sm border ${
            site.safe ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <strong>{site.safe ? 'Nên xem · An toàn:' : 'Cảnh báo · Không phù hợp:'}</strong> {site.reason}
        </div>
      </div>
    </div>
  );
}
