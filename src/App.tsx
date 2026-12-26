import { useEffect, useState } from 'react';
import {
  Monitor,
  Globe,
  FolderTree,
  Shield,
  Presentation,
  Bot,
  Star,
  BookOpen,
  HelpCircle,
  Gamepad2,
  ArrowRight,
  Menu,
  X,
  ClipboardCheck,
  Keyboard,
  Link2,
} from 'lucide-react';
import { ActiveView, AppProgress, ExamId, ShareQuizConfig, TopicId, TopicTab } from './types';
import { TOPICS, getTopicById } from './data/curriculum';
import { EXAMS, getExamById } from './data/exams';
import {
  getDefaultProgress,
  getTotalStars,
  loadProgress,
  markLessonVisited,
  recordExamResult,
  recordGameResult,
  recordQuizResult,
  recordTypingResult,
  saveProgress,
} from './utils/storage';
import { playClick } from './utils/sound';
import { CompanionAvatar } from './components/lessons/CompanionAvatar';
import { TopicDetailView } from './components/TopicDetailView';
import { AchievementsView } from './components/AchievementsView';
import { ExamView } from './components/ExamView';
import { TypingPracticeGame } from './components/games/TypingPracticeGame';
import { GameBanner } from './components/games/GamePrimitives';
import { LessonIllustration } from './components/lessons/LessonVisualCards';
import { ShareQuizBuilder } from './components/ShareQuizBuilder';
import { StudentQuizSheet } from './components/StudentQuizSheet';
import { loadShareConfig, parseQuizUrlParams } from './utils/htmlQuizExport';

const TOPIC_ICONS = {
  1: Monitor,
  2: Globe,
  3: FolderTree,
  4: Shield,
  5: Presentation,
  6: Bot,
} as const;

export default function App() {
  const [initialQuizParams] = useState(() => parseQuizUrlParams());
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [view, setView] = useState<ActiveView>(() => (initialQuizParams ? 'student-quiz' : 'home'));
  const [activeTopicId, setActiveTopicId] = useState<TopicId>(() => initialQuizParams?.topicId ?? 1);
  const [activeExamId, setActiveExamId] = useState<ExamId>('gk1');
  const [topicTab, setTopicTab] = useState<TopicTab>('lesson');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shareConfig, setShareConfig] = useState<ShareQuizConfig>(() => loadShareConfig());
  const [previewTopicId, setPreviewTopicId] = useState<TopicId>(() => initialQuizParams?.topicId ?? 1);
  const [isStudentPreview, setIsStudentPreview] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const totalStars = getTotalStars(progress);
  const totalQuestions = TOPICS.reduce((acc, t) => acc + t.questions.length, 0);
  const totalLessons = TOPICS.reduce((acc, t) => acc + t.lessons.length, 0);

  const openTopic = (id: TopicId, tab: TopicTab = 'lesson') => {
    playClick(progress.soundEnabled);
    setActiveTopicId(id);
    setTopicTab(tab);
    setView('topic');
    setMobileMenuOpen(false);
    if (tab === 'lesson') {
      setProgress((prev) => markLessonVisited(prev, id));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExam = (id: ExamId) => {
    playClick(progress.soundEnabled);
    setActiveExamId(id);
    setView('exam');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (nextView: ActiveView) => {
    playClick(progress.soundEnabled);
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDedicatedStudentLink = view === 'student-quiz' && !isStudentPreview;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#172B4D]">
      {/* Strict 3-zone Top Bar (minimal distraction-free bar on student quiz link) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE4EE] print:hidden">
        {isDedicatedStudentLink ? (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <span className="font-display text-2xl font-bold tracking-tight text-[#0284C7] whitespace-nowrap shrink-0">
              Tin học 3
            </span>
            <span className="text-xs font-semibold text-[#526480] whitespace-nowrap shrink-0">
              Phiếu ôn tập trắc nghiệm
            </span>
          </div>
        ) : (
        <>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#0284C7] whitespace-nowrap shrink-0"
          >
            Tin học 3
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#526480]" aria-label="Điều hướng chính">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#172B4D] ${
                view === 'home' ? 'text-[#0284C7]' : ''
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => openTopic(activeTopicId, 'lesson')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#172B4D] ${
                view === 'topic' && topicTab === 'lesson' ? 'text-[#0284C7]' : ''
              }`}
            >
              Bài học
            </button>
            <button
              type="button"
              onClick={() => navigate('quiz-hub')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#172B4D] ${
                view === 'quiz-hub' || view === 'exam' ? 'text-[#0284C7]' : ''
              }`}
            >
              Trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => navigate('game-hub')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#172B4D] ${
                view === 'game-hub' || view === 'typing' ? 'text-[#0284C7]' : ''
              }`}
            >
              Mini Game
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('achievements')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
            >
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span className="tabular-nums">Bảng sao ({totalStars}/18)</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg border border-[#DCE4EE] text-[#172B4D]"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#DCE4EE] bg-white px-4 py-3 flex flex-col gap-1">
            {[
              { label: 'Trang chủ', onClick: () => navigate('home') },
              { label: 'Bài học trực quan', onClick: () => openTopic(activeTopicId, 'lesson') },
              { label: 'Trắc nghiệm & Đề ôn tập', onClick: () => navigate('quiz-hub') },
              { label: 'Mini Game & Luyện gõ', onClick: () => navigate('game-hub') },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#172B4D] hover:bg-[#F4F7FA]"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        </>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 md:py-10">
        {view === 'home' && (
          <div className="space-y-10 animate-pop">
            <section className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 items-stretch bg-white border border-[#DCE4EE] rounded-3xl p-6 md:p-9">
              <div className="flex flex-col justify-center space-y-4">
                <div className="text-xs font-semibold text-[#0284C7]">
                  Sách giáo khoa Kết nối tri thức với cuộc sống · Lớp 3
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] text-[#172B4D] text-balance">
                  Học Tin học thật vui cùng Minh, An và Khoa
                </h1>
                <p className="text-[15px] md:text-base text-[#526480] leading-relaxed max-w-xl">
                  Video IT-Master đồng bộ từng bài học, bộ đề kiểm tra giữa kì – cuối kì, luyện gõ 10 ngón và 6 mini game ôn tập thú vị ngay cuối mỗi chủ đề.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openTopic(1, 'lesson')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] text-white font-semibold text-sm hover:bg-[#0369A1] transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    Bắt đầu Chủ đề 1
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('quiz-hub')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] text-[#172B4D] font-semibold text-sm hover:bg-white transition-colors whitespace-nowrap"
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#059669]" />
                    Đề ôn tập tổng hợp
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#EFF8FF] border border-[#BAE6FD] p-6 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-center gap-4 pt-2">
                  {(['Minh', 'An', 'Khoa'] as const).map((name) => (
                    <div key={name} className="flex flex-col items-center gap-2">
                      <CompanionAvatar name={name} size={74} />
                      <span className="text-sm font-bold text-[#172B4D]">{name}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t border-[#BAE6FD]">
                  <div>
                    <div className="font-mono text-2xl font-bold text-[#0369A1] tabular-nums">6</div>
                    <div className="text-xs text-[#526480] mt-0.5">Chủ đề</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-[#0369A1] tabular-nums">{totalLessons}</div>
                    <div className="text-xs text-[#526480] mt-0.5">Bài học</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-[#0369A1] tabular-nums">{totalQuestions + 2}</div>
                    <div className="text-xs text-[#526480] mt-0.5">Câu hỏi</div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6 Topics Grid */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl md:text-3xl font-bold text-[#172B4D]">6 Chủ đề học tập</h2>
                <span className="text-sm text-[#526480] tabular-nums">
                  Đã thu thập <strong className="text-[#172B4D]">{totalStars}/18</strong> ngôi sao
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TOPICS.map((topic) => {
                  const tp = progress.topics[topic.id];
                  return (
                    <article
                      key={topic.id}
                      className="bg-white border border-[#DCE4EE] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#94A3B8] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => openTopic(topic.id, 'lesson')}
                        className="block w-full text-left overflow-hidden"
                        aria-label={`Mở ${topic.code}: ${topic.title}`}
                      >
                        <LessonIllustration
                          topicId={topic.id}
                          aspectClass="aspect-video"
                          imgClassName="object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs font-semibold text-[#526480]">
                              {topic.code} · {topic.lessons.length} bài · {topic.pages}
                            </div>
                            <div className="flex items-center gap-0.5 shrink-0" aria-label={`Đạt ${tp.stars} trên 3 sao`}>
                              {[0, 1, 2].map((i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < tp.stars ? 'text-amber-500 fill-amber-400' : 'text-slate-200'}`}
                                />
                              ))}
                            </div>
                          </div>

                          <h3 className="text-xl font-bold text-[#172B4D] leading-snug">{topic.title}</h3>
                          <p className="text-sm text-[#526480] leading-relaxed line-clamp-2">{topic.intro}</p>
                        </div>

                        <div className="pt-3 border-t border-[#DCE4EE] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openTopic(topic.id, 'lesson')}
                            className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80 whitespace-nowrap"
                            style={{ color: topic.accentHex }}
                          >
                            Vào bài học
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openTopic(topic.id, 'quiz')}
                              className="px-2.5 py-1.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EE] text-xs font-semibold text-[#172B4D] hover:bg-white whitespace-nowrap"
                            >
                              Trắc nghiệm
                            </button>
                            <button
                              type="button"
                              onClick={() => openTopic(topic.id, 'game')}
                              className="px-2.5 py-1.5 rounded-lg bg-[#F4F7FA] border border-[#DCE4EE] text-xs font-semibold text-[#172B4D] hover:bg-white whitespace-nowrap"
                            >
                              Game
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {view === 'quiz-hub' && (
          <div className="space-y-9 animate-pop">
            {/* Midterm & Final Exams Section */}
            <section className="space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-[#172B4D]">Đề kiểm tra tổng hợp</h1>
                <p className="text-sm md:text-[15px] text-[#526480] mt-1">
                  Ôn tập chuẩn bị cho các đợt kiểm tra Giữa kì và Cuối kì với thang điểm 10 và phần xem lại câu sai chi tiết.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EXAMS.map((ex) => {
                  const rec = progress.exams[ex.id];
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => openExam(ex.id)}
                      className="bg-white border border-[#DCE4EE] hover:border-[#0284C7] rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-2">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center border"
                          style={{ backgroundColor: ex.softBg, borderColor: ex.borderHex, color: ex.accentHex }}
                        >
                          <ClipboardCheck className="w-5 h-5" />
                        </div>
                        <div className="text-xs font-semibold text-[#526480]">
                          {ex.questions.length} câu · {ex.durationMinutes} phút
                        </div>
                        <div className="text-lg font-bold text-[#172B4D] leading-snug">{ex.title}</div>
                        <div className="text-xs text-[#526480]">{ex.scope}</div>
                      </div>
                      <div className="pt-3 border-t border-[#DCE4EE] flex items-center justify-between text-xs font-semibold">
                        <span style={{ color: ex.accentHex }}>Bắt đầu làm</span>
                        <span className="font-mono tabular-nums text-[#526480]">
                          {rec.attempts > 0 ? `${((rec.bestScore / rec.total) * 10).toFixed(1)}đ` : 'Chưa làm'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Per-topic quizzes */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#172B4D]">Trắc nghiệm theo từng chủ đề</h2>
                  <p className="text-sm text-[#526480] mt-0.5">Đạt từ 70% để nhận sao trắc nghiệm cho từng chủ đề.</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('share-quiz')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
                >
                  <Link2 className="w-4 h-4" />
                  Tạo link HTML giao bài
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TOPICS.map((t) => {
                  const tp = progress.topics[t.id];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => openTopic(t.id, 'quiz')}
                      className="bg-white border border-[#DCE4EE] hover:border-[#0284C7] rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-colors"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#526480]">
                          {t.code} · {t.questions.length} câu hỏi
                        </div>
                        <div className="text-xl font-bold text-[#172B4D] mt-1">{t.shortTitle}</div>
                        <p className="text-xs text-[#526480] mt-1.5 leading-relaxed">
                          {tp.quizCompleted
                            ? `Điểm cao nhất: ${tp.quizBestScore}/${tp.quizTotal}`
                            : 'Chưa làm bài — bấm để bắt đầu ngay!'}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: t.accentHex }}>
                        <HelpCircle className="w-4 h-4" />
                        Làm bài ngay
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {view === 'game-hub' && (
          <div className="space-y-6 animate-pop">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-[#172B4D]">Sân chơi Mini Game &amp; Luyện gõ</h1>
                <p className="text-sm md:text-[15px] text-[#526480] mt-1">
                  6 trò chơi tương tác bám sát từng chủ đề cùng phòng luyện gõ 10 ngón chuẩn SGK Bài 5.
                </p>
              </div>
            </div>

            {/* Featured 10-Finger Typing Lab */}
            <button
              type="button"
              onClick={() => navigate('typing')}
              className="w-full bg-white border border-[#BAE6FD] hover:border-[#0284C7] rounded-2xl p-5 md:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#EFF8FF] border border-[#BAE6FD] text-[#0284C7] flex items-center justify-center shrink-0">
                  <Keyboard className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#0284C7]">Thực hành nổi bật · SGK Bài 5</div>
                  <div className="text-xl font-bold text-[#172B4D] mt-0.5">Phòng Luyện Gõ 10 Ngón</div>
                  <p className="text-sm text-[#526480] mt-1">
                    Luyện hàng cơ sở (F, J), hàng trên, hàng dưới và từ tiếng Việt ngắn — tính tốc độ WPM và độ chính xác trực tiếp!
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold whitespace-nowrap">
                  Mở phòng gõ
                  <ArrowRight className="w-4 h-4" />
                </span>
                {progress.typing.sessionsCompleted > 0 && (
                  <div className="text-xs font-mono text-[#526480] mt-1.5 tabular-nums">
                    Kỉ lục: {progress.typing.bestWpm} WPM · {progress.typing.bestAccuracy}%
                  </div>
                )}
              </div>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TOPICS.map((t) => {
                const tp = progress.topics[t.id];
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => openTopic(t.id, 'game')}
                    className="group bg-white border border-[#DCE4EE] hover:border-[#0284C7] rounded-2xl overflow-hidden text-left flex flex-col justify-between transition-all hover:-translate-y-0.5"
                  >
                    <GameBanner
                      topicId={t.id}
                      aspectClass="aspect-video"
                      imgClassName="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#526480]">
                          {t.code} · {t.shortTitle}
                        </div>
                        <div className="text-lg font-bold text-[#172B4D] mt-0.5 leading-snug">{t.gameTitle}</div>
                        <p className="text-xs text-[#526480] mt-1 leading-relaxed">{t.gameDescription}</p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#DCE4EE] text-xs font-semibold">
                        <span style={{ color: t.accentHex }} className="inline-flex items-center gap-1.5">
                          <Gamepad2 className="w-4 h-4" /> Chơi ngay
                        </span>
                        <span className="font-mono text-[#526480] tabular-nums">
                          {tp.gameCompleted ? `Kỉ lục: ${tp.gameBestScore}đ` : 'Chưa chơi'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {view === 'topic' && (
          <TopicDetailView
            key={`${activeTopicId}-${topicTab}`}
            topic={getTopicById(activeTopicId)}
            initialTab={topicTab}
            progress={progress.topics[activeTopicId]}
            soundEnabled={progress.soundEnabled}
            onToggleSound={() => setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
            onBack={() => navigate('home')}
            onQuizComplete={(score, total) => setProgress((prev) => recordQuizResult(prev, activeTopicId, score, total))}
            onGameComplete={(score) => setProgress((prev) => recordGameResult(prev, activeTopicId, score))}
            onOpenTyping={() => navigate('typing')}
            onShareQuiz={() => navigate('share-quiz')}
          />
        )}

        {view === 'share-quiz' && (
          <ShareQuizBuilder
            config={shareConfig}
            soundEnabled={progress.soundEnabled}
            onChangeConfig={setShareConfig}
            onPreviewTopic={(tid) => {
              setPreviewTopicId(tid);
              setIsStudentPreview(true);
              setView('student-quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => navigate('quiz-hub')}
          />
        )}

        {view === 'student-quiz' && (
          <StudentQuizSheet
            topic={getTopicById(isStudentPreview ? previewTopicId : initialQuizParams?.topicId ?? activeTopicId)}
            config={isStudentPreview ? shareConfig : initialQuizParams?.config ?? shareConfig}
            soundEnabled={progress.soundEnabled}
            isPreview={isStudentPreview}
            onBack={
              isStudentPreview
                ? () => {
                    setIsStudentPreview(false);
                    setView('share-quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                : undefined
            }
            onSubmitRecord={(score, total, studentName) => {
              const targetId = isStudentPreview ? previewTopicId : initialQuizParams?.topicId ?? activeTopicId;
              setProgress((prev) => ({
                ...recordQuizResult(prev, targetId, score, total),
                studentName: prev.studentName || studentName,
              }));
            }}
          />
        )}

        {view === 'exam' && (
          <ExamView
            key={activeExamId}
            exam={getExamById(activeExamId)}
            soundEnabled={progress.soundEnabled}
            onBack={() => navigate('quiz-hub')}
            onComplete={(score, total) => setProgress((prev) => recordExamResult(prev, activeExamId, score, total))}
          />
        )}

        {view === 'typing' && (
          <TypingPracticeGame
            soundEnabled={progress.soundEnabled}
            onBack={() => navigate('game-hub')}
            onComplete={(wpm, acc) => setProgress((prev) => recordTypingResult(prev, wpm, acc))}
          />
        )}

        {view === 'achievements' && (
          <AchievementsView
            progress={progress}
            onUpdateName={(name) => setProgress((prev) => ({ ...prev, studentName: name }))}
            onResetAll={() => setProgress(getDefaultProgress())}
            onOpenTopic={(id) => openTopic(id, 'lesson')}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE4EE] bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#526480]">
          <span>Tin học 3 · Nội dung bám sát SGK Kết nối tri thức với cuộc sống</span>
          <span>Tiến độ &amp; giấy khen được lưu tự động trên thiết bị này</span>
        </div>
      </footer>
    </div>
  );
}
