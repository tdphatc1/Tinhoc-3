export type TopicId = 1 | 2 | 3 | 4 | 5 | 6;

export interface LessonSummary {
  id: string;
  number: number;
  title: string;
  pages: string;
  companion: 'Minh' | 'An' | 'Khoa';
  goal: string;
  keyTakeaway: string;
  highlights: { label: string; detail: string }[];
  realLifeExample: string;
}

export interface QuizQuestion {
  id: string;
  lessonRef: string;
  situation: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  skillTag: string;
}

export interface TopicData {
  id: TopicId;
  code: string;
  title: string;
  shortTitle: string;
  pages: string;
  accentHex: string;
  softBg: string;
  borderHex: string;
  companion: 'Minh' | 'An' | 'Khoa';
  intro: string;
  gameTitle: string;
  gameDescription: string;
  lessons: LessonSummary[];
  questions: QuizQuestion[];
}

export interface TopicProgress {
  lessonVisited: boolean;
  quizBestScore: number; // 0..total
  quizTotal: number;
  quizCompleted: boolean;
  gameBestScore: number;
  gameCompleted: boolean;
  stars: number; // 0..3
}

export type ExamId = 'gk1' | 'ck1' | 'gk2' | 'ck2';

export interface ExamRecord {
  bestScore: number;
  total: number;
  attempts: number;
}

export interface TypingRecord {
  bestWpm: number;
  bestAccuracy: number;
  sessionsCompleted: number;
}

export interface AppProgress {
  topics: Record<TopicId, TopicProgress>;
  exams: Record<ExamId, ExamRecord>;
  typing: TypingRecord;
  soundEnabled: boolean;
  studentName: string;
}

export interface ShareQuizConfig {
  teacherName: string;
  teacherEmail: string;
  sheetWebhookUrl: string;
  note: string;
  shuffleQuestions: boolean;
  showAnswersAfterSubmit: boolean;
}

export type ActiveView = 'home' | 'topic' | 'quiz-hub' | 'game-hub' | 'achievements' | 'exam' | 'typing' | 'share-quiz' | 'student-quiz';
export type TopicTab = 'lesson' | 'quiz' | 'game';
