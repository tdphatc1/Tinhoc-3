import { AppProgress, ExamId, ExamRecord, TopicId, TopicProgress, TypingRecord } from '../types';

const STORAGE_KEY = 'tinhoc3_kntt_progress_v1';

function emptyTopicProgress(): TopicProgress {
  return {
    lessonVisited: false,
    quizBestScore: 0,
    quizTotal: 0,
    quizCompleted: false,
    gameBestScore: 0,
    gameCompleted: false,
    stars: 0,
  };
}

function emptyExamRecord(): ExamRecord {
  return {
    bestScore: 0,
    total: 0,
    attempts: 0,
  };
}

function emptyTypingRecord(): TypingRecord {
  return {
    bestWpm: 0,
    bestAccuracy: 0,
    sessionsCompleted: 0,
  };
}

export function getDefaultProgress(): AppProgress {
  return {
    topics: {
      1: emptyTopicProgress(),
      2: emptyTopicProgress(),
      3: emptyTopicProgress(),
      4: emptyTopicProgress(),
      5: emptyTopicProgress(),
      6: emptyTopicProgress(),
    },
    exams: {
      gk1: emptyExamRecord(),
      ck1: emptyExamRecord(),
      gk2: emptyExamRecord(),
      ck2: emptyExamRecord(),
    },
    typing: emptyTypingRecord(),
    soundEnabled: true,
    studentName: '',
  };
}

function calcStars(tp: TopicProgress): number {
  let stars = 0;
  if (tp.lessonVisited) stars += 1;
  if (tp.quizCompleted && tp.quizTotal > 0 && tp.quizBestScore / tp.quizTotal >= 0.7) {
    stars += 1;
  }
  if (tp.gameCompleted) stars += 1;
  return stars;
}

export function loadProgress(): AppProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    const defaults = getDefaultProgress();
    const mergedTopics = { ...defaults.topics };
    ([1, 2, 3, 4, 5, 6] as TopicId[]).forEach((id) => {
      if (parsed.topics && parsed.topics[id]) {
        const tp = { ...emptyTopicProgress(), ...parsed.topics[id] };
        tp.stars = calcStars(tp);
        mergedTopics[id] = tp;
      }
    });
    const mergedExams = { ...defaults.exams };
    (['gk1', 'ck1', 'gk2', 'ck2'] as ExamId[]).forEach((eid) => {
      if (parsed.exams && parsed.exams[eid]) {
        mergedExams[eid] = { ...emptyExamRecord(), ...parsed.exams[eid] };
      }
    });
    return {
      topics: mergedTopics,
      exams: mergedExams,
      typing: parsed.typing ? { ...emptyTypingRecord(), ...parsed.typing } : emptyTypingRecord(),
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function markLessonVisited(progress: AppProgress, topicId: TopicId): AppProgress {
  const nextTopic = { ...progress.topics[topicId], lessonVisited: true };
  nextTopic.stars = calcStars(nextTopic);
  return { ...progress, topics: { ...progress.topics, [topicId]: nextTopic } };
}

export function recordQuizResult(progress: AppProgress, topicId: TopicId, score: number, total: number): AppProgress {
  const prev = progress.topics[topicId];
  const nextTopic: TopicProgress = {
    ...prev,
    quizCompleted: true,
    quizTotal: total,
    quizBestScore: Math.max(prev.quizBestScore, score),
  };
  nextTopic.stars = calcStars(nextTopic);
  return { ...progress, topics: { ...progress.topics, [topicId]: nextTopic } };
}

export function recordGameResult(progress: AppProgress, topicId: TopicId, score: number): AppProgress {
  const prev = progress.topics[topicId];
  const nextTopic: TopicProgress = {
    ...prev,
    gameCompleted: true,
    gameBestScore: Math.max(prev.gameBestScore, score),
  };
  nextTopic.stars = calcStars(nextTopic);
  return { ...progress, topics: { ...progress.topics, [topicId]: nextTopic } };
}

export function recordExamResult(progress: AppProgress, examId: ExamId, score: number, total: number): AppProgress {
  const prev = progress.exams[examId];
  const nextExam: ExamRecord = {
    bestScore: Math.max(prev.bestScore, score),
    total,
    attempts: prev.attempts + 1,
  };
  return { ...progress, exams: { ...progress.exams, [examId]: nextExam } };
}

export function recordTypingResult(progress: AppProgress, wpm: number, accuracy: number): AppProgress {
  const prev = progress.typing;
  return {
    ...progress,
    typing: {
      bestWpm: Math.max(prev.bestWpm, wpm),
      bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
      sessionsCompleted: prev.sessionsCompleted + 1,
    },
  };
}

export function getTotalStars(progress: AppProgress): number {
  return ([1, 2, 3, 4, 5, 6] as TopicId[]).reduce((sum, id) => sum + progress.topics[id].stars, 0);
}
