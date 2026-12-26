import { ExamId, QuizQuestion } from '../types';
import { TOPICS } from './curriculum';

export interface ExamConfig {
  id: ExamId;
  title: string;
  shortTitle: string;
  scope: string;
  durationMinutes: number;
  accentHex: string;
  softBg: string;
  borderHex: string;
  questions: QuizQuestion[];
}

const EXTRA_GK1_QUESTIONS: QuizQuestion[] = [
  {
    id: 'ex-gk1-1',
    lessonRef: 'Bài 2',
    skillTag: 'Xử lí thông tin',
    situation: 'Khi em chạy xe đạp ngoài sân thấy phía trước có vũng nước, em liền bẻ tay lái vòng qua bên cạnh.',
    question: 'Bộ phận nào của cơ thể đã xử lí thông tin để quyết định vòng tránh?',
    options: ['Bàn chân', 'Bộ não', 'Đôi tay', 'Đôi tai'],
    correctIndex: 1,
    explanation: 'Mắt thu nhận hình ảnh vũng nước, gửi về bộ não xử lí và ra quyết định điều khiển tay lái tránh.',
  },
  {
    id: 'ex-gk1-2',
    lessonRef: 'Bài 5',
    skillTag: 'Khu vực chính bàn phím',
    situation: 'Trong giờ thực hành, cô giáo hỏi phím nào dài nhất trên bàn phím máy tính.',
    question: 'Phím dài nhất đó là phím nào và do ngón tay nào phụ trách?',
    options: [
      'Phím Enter — do hai ngón út phụ trách',
      'Phím dấu cách (Space) — do hai ngón cái phụ trách',
      'Phím F và J — do hai ngón trỏ phụ trách',
      'Phím số 0 — do ngón giữa phụ trách',
    ],
    correctIndex: 1,
    explanation: 'Phím dấu cách (Space) là phím dài nhất ở hàng dưới cùng, được gõ bằng hai ngón cái.',
  },
];

function byTopic(id: number): QuizQuestion[] {
  return TOPICS.find((t) => t.id === id)?.questions ?? [];
}

function pickEvenly(lists: QuizQuestion[][], limit: number): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  let round = 0;
  while (result.length < limit) {
    let added = false;
    for (const list of lists) {
      if (round < list.length && result.length < limit) {
        result.push(list[round]);
        added = true;
      }
    }
    if (!added) break;
    round += 1;
  }
  return result;
}

export const EXAMS: ExamConfig[] = [
  {
    id: 'gk1',
    title: 'Đề ôn tập Giữa học kì 1',
    shortTitle: 'Giữa kì 1',
    scope: 'Chủ đề 1 (Bài 1 – Bài 5)',
    durationMinutes: 15,
    accentHex: '#0284C7',
    softBg: '#EFF8FF',
    borderHex: '#BAE6FD',
    questions: [...byTopic(1), ...EXTRA_GK1_QUESTIONS],
  },
  {
    id: 'ck1',
    title: 'Đề ôn tập Cuối học kì 1',
    shortTitle: 'Cuối kì 1',
    scope: 'Chủ đề 1 – 3 (Bài 1 – Bài 9)',
    durationMinutes: 20,
    accentHex: '#2563EB',
    softBg: '#EFF6FF',
    borderHex: '#BFDBFE',
    questions: pickEvenly([byTopic(1), byTopic(2), byTopic(3)], 15),
  },
  {
    id: 'gk2',
    title: 'Đề ôn tập Giữa học kì 2',
    shortTitle: 'Giữa kì 2',
    scope: 'Chủ đề 4 – 5 (Bài 10 – Bài 13)',
    durationMinutes: 15,
    accentHex: '#7C3AED',
    softBg: '#F5F3FF',
    borderHex: '#DDD6FE',
    questions: [...byTopic(4), ...byTopic(5)],
  },
  {
    id: 'ck2',
    title: 'Đề ôn tập Cuối năm học',
    shortTitle: 'Cuối năm',
    scope: 'Toàn bộ Chủ đề 1 – 6 (Bài 1 – Bài 16)',
    durationMinutes: 25,
    accentHex: '#059669',
    softBg: '#ECFDF5',
    borderHex: '#A7F3D0',
    questions: pickEvenly(
      [byTopic(1), byTopic(2), byTopic(3), byTopic(4), byTopic(5), byTopic(6)],
      20
    ),
  },
];

export function getExamById(id: ExamId): ExamConfig {
  return EXAMS.find((e) => e.id === id) ?? EXAMS[0];
}
