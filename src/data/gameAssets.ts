import { TopicId } from '../types';
import banner1 from '../assets/images/game_banner_detective_1798038178988.jpg';
import banner2 from '../assets/images/game_banner_internet_1798038179532.jpg';
import banner3 from '../assets/images/game_banner_warehouse_1798038177563.jpg';
import banner4 from '../assets/images/game_banner_shield_1798038180603.jpg';
import banner5 from '../assets/images/game_banner_space_1798038180484.jpg';
import banner6 from '../assets/images/game_banner_robot_1798038180558.jpg';

export const GAME_BANNERS: Record<TopicId, string> = {
  1: banner1,
  2: banner2,
  3: banner3,
  4: banner4,
  5: banner5,
  6: banner6,
};

export const GAME_BANNER_ALTS: Record<TopicId, string> = {
  1: 'Minh họa Thám Tử Thiết Bị & Bàn Phím với bàn máy tính thân thiện và kính lúp soi phím F, J',
  2: 'Minh họa Thuyền Trưởng Internet An Toàn chèo thuyền giữa bầu trời xanh và la bàn tỏa sáng',
  3: 'Minh họa Nhà Kho Thông Minh ngăn nắp với các hộp rau củ, trái cây và thiết bị máy tính',
  4: 'Minh họa Hiệp Sĩ Bảo Vệ Mật Khẩu cầm khiên ổ khóa vàng trước pháo đài máy tính',
  5: 'Minh họa Vũ Trụ & Chuột Thần Tốc với tên lửa bay qua Kim tinh, Sao Thổ và ngôi sao sáng',
  6: 'Minh họa Lập Trình Rô-bốt Về Đích với rô-bốt xanh đáng yêu bước trên sân ô vuông tới cờ đỏ',
};

export const GAME_FALLBACK_GRADIENTS: Record<TopicId, string> = {
  1: 'from-sky-500 via-blue-500 to-cyan-400',
  2: 'from-teal-500 via-emerald-500 to-sky-400',
  3: 'from-blue-600 via-sky-500 to-amber-400',
  4: 'from-amber-500 via-orange-500 to-blue-600',
  5: 'from-indigo-900 via-violet-800 to-purple-600',
  6: 'from-emerald-600 via-teal-500 to-lime-400',
};
