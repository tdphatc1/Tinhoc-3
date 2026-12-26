import { TopicId } from '../types';
import lesson1 from '../assets/images/lesson_topic1_computer_1798038643500.jpg';
import lesson2 from '../assets/images/lesson_topic2_internet_1798038642059.jpg';
import lesson3 from '../assets/images/lesson_topic3_folders_1798038644879.jpg';
import lesson4 from '../assets/images/lesson_topic4_privacy_1798038644798.jpg';
import lesson5 from '../assets/images/lesson_topic5_science_1798038645680.jpg';
import lesson6 from '../assets/images/lesson_topic6_steps_1798038645774.jpg';

export interface LessonVisualMeta {
  src: string;
  alt: string;
  caption: string;
  gradient: string;
}

export const LESSON_ILLUSTRATIONS: Record<TopicId, LessonVisualMeta> = {
  1: {
    src: lesson1,
    alt: 'Minh họa học sinh lớp 3 ngồi đúng tư thế trước máy tính để bàn gồm màn hình, thân máy, bàn phím, chuột và loa',
    caption: 'Tư thế ngồi học đúng và các bộ phận quen thuộc của máy tính để bàn',
    gradient: 'from-sky-500 to-cyan-400',
  },
  2: {
    src: lesson2,
    alt: 'Minh họa học sinh khám phá Internet an toàn cùng mẹ với thời tiết, sách truyện, bóng đá và âm nhạc',
    caption: 'Khám phá kho thông tin hữu ích trên Internet cùng sự đồng hành của người lớn',
    gradient: 'from-teal-500 to-emerald-400',
  },
  3: {
    src: lesson3,
    alt: 'Minh họa giá sách ngăn nắp phân theo nhóm chuyển sang sơ đồ hình cây với các thư mục màu vàng',
    caption: 'Từ cách sắp xếp góc học tập gọn gàng đến sơ đồ cây thư mục trong máy tính',
    gradient: 'from-blue-600 to-sky-400',
  },
  4: {
    src: lesson4,
    alt: 'Minh họa bạn nhỏ đặt khiên ổ khóa vàng bảo vệ máy tính, bên cạnh USB và bức thư được bảo vệ an toàn',
    caption: 'Đặt mật khẩu bảo vệ máy tính và cẩn trọng khi trao đổi thông tin qua USB hay Internet',
    gradient: 'from-amber-500 to-orange-400',
  },
  5: {
    src: lesson5,
    alt: 'Minh họa bài trình chiếu Hoa Mai Vàng cùng Hệ Mặt Trời và vòng đời của loài bướm',
    caption: 'Tạo bài trình chiếu sinh động và khám phá tự nhiên kỳ thú nhờ máy tính',
    gradient: 'from-violet-600 to-purple-400',
  },
  6: {
    src: lesson6,
    alt: 'Minh họa các bước buổi sáng, đèn tín hiệu giao thông cho người đi bộ và rô-bốt đi tới cờ đích',
    caption: 'Thực hiện việc theo từng bước, câu điều kiện Nếu… thì… và chỉ dẫn rô-bốt',
    gradient: 'from-emerald-600 to-teal-400',
  },
};
