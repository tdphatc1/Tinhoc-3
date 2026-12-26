import { TopicId } from '../types';

export interface TopicVideo {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  lessonRef: string;
  description: string;
}

export const TOPIC_VIDEOS: Record<TopicId, TopicVideo[]> = {
  1: [
    {
      id: 't1-v1',
      youtubeId: 'lD8kzdieNpM',
      title: 'Tin Học 3 - Bài 1: Thông tin và quyết định',
      channel: 'IT-Master',
      lessonRef: 'Bài 1',
      description: 'Hiểu vai trò của thông tin đối với việc ra quyết định và ba dạng thông tin thường gặp (chữ, hình ảnh, âm thanh).',
    },
    {
      id: 't1-v2',
      youtubeId: 'tPAQWlEq5Zs',
      title: 'Tin Học 3 - Bài 2: Xử lí thông tin',
      channel: 'IT-Master',
      lessonRef: 'Bài 2',
      description: 'Khám phá cách bộ não con người và các thiết bị điện trong gia đình tiếp nhận, xử lí thông tin để hành động.',
    },
    {
      id: 't1-v3',
      youtubeId: 'pLLqACjYggw',
      title: 'Tin Học 3 - Bài 3: Máy tính và em',
      channel: 'IT-Master',
      lessonRef: 'Bài 3',
      description: 'Nhận diện các bộ phận cơ bản của máy tính để bàn, laptop, máy tính bảng và quy tắc an toàn về điện.',
    },
    {
      id: 't1-v4',
      youtubeId: 'Z6P4a-ttLTY',
      title: 'Tin Học 3 - Bài 4: Làm việc với máy tính',
      channel: 'IT-Master',
      lessonRef: 'Bài 4',
      description: 'Tư thế ngồi đúng, 5 thao tác chuột cơ bản và cách khởi động, tắt máy tính an toàn.',
    },
    {
      id: 't1-v5',
      youtubeId: 'n5t_h1FdvHg',
      title: 'Tin Học 3 - Bài 5: Sử dụng bàn phím',
      channel: 'IT-Master',
      lessonRef: 'Bài 5',
      description: 'Làm quen với khu vực chính của bàn phím, hai phím có gờ F – J và cách đặt 10 ngón tay.',
    },
  ],
  2: [
    {
      id: 't2-v1',
      youtubeId: 'qmfgc1ezlDE',
      title: 'Tin Học 3 - Bài 6: Khám phá thông tin trên Internet',
      channel: 'IT-Master',
      lessonRef: 'Bài 6',
      description: 'Khám phá kho thông tin khổng lồ trên Internet và biết cách lựa chọn nội dung an toàn, phù hợp lứa tuổi.',
    },
  ],
  3: [
    {
      id: 't3-v1',
      youtubeId: '0ePVMN-E5fI',
      title: 'Tin Học 3 - Bài 7: Sắp xếp để dễ tìm',
      channel: 'IT-Master',
      lessonRef: 'Bài 7',
      description: 'Cách phân loại đồ vật và dữ liệu theo đặc điểm chung để tìm kiếm nhanh chóng hơn.',
    },
    {
      id: 't3-v2',
      youtubeId: 'AY9XVmtIvZ8',
      title: 'Tin Học 3 - Bài 8: Sơ đồ hình cây. Tổ chức thông tin trong máy tính',
      channel: 'IT-Master',
      lessonRef: 'Bài 8',
      description: 'Hiểu sơ đồ hình cây và phân biệt ổ đĩa, thư mục, tệp tin trong máy tính.',
    },
    {
      id: 't3-v3',
      youtubeId: 'BGYZ-kJQllU',
      title: 'Tin Học 3 - Bài 9: Thực hành với tệp và thư mục trong máy tính',
      channel: 'IT-Master',
      lessonRef: 'Bài 9',
      description: 'Hướng dẫn thao tác mở This PC, tạo thư mục mới, đổi tên, xoá thư mục và tìm tệp.',
    },
  ],
  4: [
    {
      id: 't4-v1',
      youtubeId: 'pO97Rx7iScw',
      title: 'Tin Học 3 - Bài 10: Bảo vệ thông tin khi dùng máy tính',
      channel: 'IT-Master',
      lessonRef: 'Bài 10',
      description: 'Nhận biết thông tin cá nhân, gia đình cần giữ bí mật và cách phòng tránh người xấu trên mạng.',
    },
  ],
  5: [
    {
      id: 't5-v1',
      youtubeId: 'QCjwbcD7yoI',
      title: 'Tin Học 3 - Bài 11: Bài trình chiếu của em',
      channel: 'IT-Master',
      lessonRef: 'Bài 11',
      description: 'Cách tạo trang chiếu mới, gõ chữ, chèn ảnh, trình chiếu toàn màn hình (F5) và lưu tệp.',
    },
    {
      id: 't5-v2',
      youtubeId: 'nUJdGpQZQ3Q',
      title: 'Tin Học 3 - Bài 12: Tìm hiểu về thế giới tự nhiên',
      channel: 'IT-Master',
      lessonRef: 'Bài 12',
      description: 'Sử dụng máy tính để khám phá Hệ Mặt Trời và vòng đời của loài bướm sinh động, trực quan.',
    },
    {
      id: 't5-v3',
      youtubeId: 'LPw0_sq56rI',
      title: 'Tin Học 3 - Bài 13: Luyện tập sử dụng chuột',
      channel: 'IT-Master',
      lessonRef: 'Bài 13',
      description: 'Rèn luyện cầm chuột đúng cách, 5 thao tác chuột cơ bản và sử dụng nút cuộn chuột.',
    },
  ],
  6: [
    {
      id: 't6-v1',
      youtubeId: '5cSpVxrQTyc',
      title: 'Tin Học 3 - Bài 14: Em thực hiện công việc như thế nào?',
      channel: 'IT-Master',
      lessonRef: 'Bài 14',
      description: 'Thực hiện công việc theo từng bước đúng thứ tự và chia việc lớn thành những việc nhỏ hơn.',
    },
    {
      id: 't6-v2',
      youtubeId: 'xqROerGVlx4',
      title: 'Tin Học 3 - Bài 15: Công việc được thực hiện theo điều kiện',
      channel: 'IT-Master',
      lessonRef: 'Bài 15',
      description: 'Diễn đạt hành động phụ thuộc vào điều kiện bằng cấu trúc "Nếu … thì …".',
    },
    {
      id: 't6-v3',
      youtubeId: 'NuzyN0WFzgU',
      title: 'Bài 16: Công việc của em và sự trợ giúp của máy tính',
      channel: 'Bài giảng bổ sung',
      lessonRef: 'Bài 16',
      description: 'Xác định điều đã cho và sản phẩm cần tạo; thực hiện kế hoạch trình chiếu có sự trợ giúp của máy tính.',
    },
  ],
};
