import { useState } from 'react';
import { Lock, ShieldCheck, Usb, Globe, CheckCircle2, ShieldAlert } from 'lucide-react';
import { playClick } from '../../utils/sound';

const INFO_ITEMS = [
  { id: 'name', label: 'Họ tên, ngày sinh, địa chỉ nhà', secret: true, why: 'Người xấu có thể tìm đến nhà hoặc mạo danh em và gia đình.' },
  { id: 'phone', label: 'Số điện thoại của bố mẹ', secret: true, why: 'Không công khai để tránh bị làm phiền hoặc lừa đảo.' },
  { id: 'pass', label: 'Mật khẩu máy tính / tài khoản', secret: true, why: 'Cần giữ bí mật để người khác không tự ý vào máy lấy thông tin.' },
  { id: 'bank', label: 'Thông tin thẻ ngân hàng', secret: true, why: 'Bí mật tài chính của gia đình — tuyệt đối không chia sẻ cho người lạ.' },
  { id: 'poem', label: 'Bài thơ hay em yêu thích', secret: false, why: 'Đây là nội dung học tập, giải trí chung — có thể chia sẻ vui vẻ.' },
  { id: 'flower', label: 'Bức tranh em vẽ bông hoa', secret: false, why: 'An toàn để khoe cùng thầy cô và bạn bè (không kèm địa chỉ nhà).' },
];

interface Props {
  soundEnabled: boolean;
}

export function Topic4Interactive({ soundEnabled }: Props) {
  const [selectedId, setSelectedId] = useState('name');
  const [exchange, setExchange] = useState<'usb' | 'internet'>('usb');
  const active = INFO_ITEMS.find((i) => i.id === selectedId) ?? INFO_ITEMS[0];

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-[#172B4D]">Lá chắn bảo vệ thông tin cá nhân</h3>
        <p className="text-sm text-[#526480] mt-0.5">Chạm vào từng mục để biết thông tin nào cần giữ bí mật, thông tin nào có thể chia sẻ</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-4">
          {INFO_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setSelectedId(item.id);
              }}
              className={`p-3.5 rounded-xl border text-left flex items-start gap-2.5 transition-colors ${
                selectedId === item.id
                  ? item.secret
                    ? 'bg-amber-50 border-amber-500'
                    : 'bg-emerald-50 border-emerald-500'
                  : 'bg-[#F4F7FA] border-[#DCE4EE] hover:bg-white'
              }`}
            >
              {item.secret ? (
                <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              )}
              <span className="text-sm font-semibold text-[#172B4D]">{item.label}</span>
            </button>
          ))}
        </div>

        <div
          className={`mt-3 p-4 rounded-xl border flex items-start gap-3 animate-pop ${
            active.secret ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          {active.secret ? (
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          )}
          <div className="text-sm">
            <strong>{active.secret ? 'Cần giữ bí mật:' : 'Có thể chia sẻ an toàn:'}</strong> {active.why}
          </div>
        </div>
      </div>

      <div className="pt-5 border-t border-[#DCE4EE]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-lg font-bold text-[#172B4D]">Hai cách trao đổi thông tin giữa các máy tính</h4>
          <div className="flex gap-1 p-1 bg-[#F4F7FA] rounded-xl border border-[#DCE4EE]">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setExchange('usb');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
                exchange === 'usb' ? 'bg-white text-[#D97706] shadow-sm' : 'text-[#526480]'
              }`}
            >
              <Usb className="w-4 h-4" />
              Thiết bị nhớ (USB)
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setExchange('internet');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
                exchange === 'internet' ? 'bg-white text-[#0284C7] shadow-sm' : 'text-[#526480]'
              }`}
            >
              <Globe className="w-4 h-4" />
              Qua Internet
            </button>
          </div>
        </div>

        <div className="mt-3 p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] text-sm text-[#172B4D]">
          {exchange === 'usb' ? (
            <p>
              <strong>Thiết bị lưu trữ (USB, thẻ nhớ):</strong> Giúp em sao chép ảnh, bài trình chiếu sang máy tính khác mà <strong>không cần kết nối Internet</strong>. Chỉ cắm USB đáng tin cậy từ bố mẹ hoặc thầy cô!
            </p>
          ) : (
            <p>
              <strong>Qua mạng Internet (thư điện tử, gọi video):</strong> Gửi thông tin nhanh tới người thân ở xa. Lưu ý: nhờ người lớn gửi giúp và <strong>không mở tệp từ người không quen biết</strong>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
