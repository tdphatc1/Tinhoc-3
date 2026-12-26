import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  HelpCircle,
  Gamepad2,
  Star,
  CheckCircle2,
  Volume2,
  VolumeX,
  Keyboard,
  PlayCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { TopicData, TopicProgress, TopicTab } from '../types';
import { CompanionAvatar } from './lessons/CompanionAvatar';
import { LessonHighlightArt, LessonIllustration } from './lessons/LessonVisualCards';
import { Topic1Interactive } from './lessons/Topic1Interactive';
import { Topic2Interactive } from './lessons/Topic2Interactive';
import { Topic3Interactive } from './lessons/Topic3Interactive';
import { Topic4Interactive } from './lessons/Topic4Interactive';
import { Topic5Interactive } from './lessons/Topic5Interactive';
import { Topic6Interactive } from './lessons/Topic6Interactive';
import { TopicVideoSection } from './TopicVideoSection';
import { QuizView } from './QuizView';
import { Game1DeviceKeyboard } from './games/Game1DeviceKeyboard';
import { Game2SafeInternet } from './games/Game2SafeInternet';
import { Game3SmartStorage } from './games/Game3SmartStorage';
import { Game4PrivacyShield } from './games/Game4PrivacyShield';
import { Game5MouseSpace } from './games/Game5MouseSpace';
import { Game6RobotCoder } from './games/Game6RobotCoder';
import { playClick } from '../utils/sound';

interface TopicDetailViewProps {
  topic: TopicData;
  initialTab: TopicTab;
  progress: TopicProgress;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
  onQuizComplete: (score: number, total: number) => void;
  onGameComplete: (score: number) => void;
  onOpenTyping: () => void;
  onShareQuiz?: () => void;
}

export function TopicDetailView({
  topic,
  initialTab,
  progress,
  soundEnabled,
  onToggleSound,
  onBack,
  onQuizComplete,
  onGameComplete,
  onOpenTyping,
  onShareQuiz,
}: TopicDetailViewProps) {
  const [tab, setTab] = useState<TopicTab>(initialTab);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);

  const activeLesson = topic.lessons[activeLessonIdx] ?? topic.lessons[0];

  const renderInteractiveLab = () => {
    switch (topic.id) {
      case 1:
        return <Topic1Interactive soundEnabled={soundEnabled} />;
      case 2:
        return <Topic2Interactive soundEnabled={soundEnabled} />;
      case 3:
        return <Topic3Interactive soundEnabled={soundEnabled} />;
      case 4:
        return <Topic4Interactive soundEnabled={soundEnabled} />;
      case 5:
        return <Topic5Interactive soundEnabled={soundEnabled} />;
      case 6:
        return <Topic6Interactive soundEnabled={soundEnabled} />;
    }
  };

  const renderMiniGame = () => {
    switch (topic.id) {
      case 1:
        return <Game1DeviceKeyboard soundEnabled={soundEnabled} onFinish={onGameComplete} />;
      case 2:
        return <Game2SafeInternet soundEnabled={soundEnabled} onFinish={onGameComplete} />;
      case 3:
        return <Game3SmartStorage soundEnabled={soundEnabled} onFinish={onGameComplete} />;
      case 4:
        return <Game4PrivacyShield soundEnabled={soundEnabled} onFinish={onGameComplete} />;
      case 5:
        return <Game5MouseSpace soundEnabled={soundEnabled} onFinish={onGameComplete} />;
      case 6:
        return <Game6RobotCoder soundEnabled={soundEnabled} onFinish={onGameComplete} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#526480] hover:text-[#172B4D] whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách chủ đề
          </button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm font-semibold text-[#172B4D] tabular-nums" aria-label={`Đã đạt ${progress.stars} trên 3 sao`}>
              {[0, 1, 2].map((i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < progress.stars ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}`}
                />
              ))}
              <span className="ml-1">{progress.stars}/3</span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE4EE] text-xs font-semibold text-[#526480] hover:text-[#172B4D] whitespace-nowrap"
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#0284C7]" /> : <VolumeX className="w-4 h-4" />}
              {soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[#526480]">
              {topic.code} · {topic.pages} · {topic.lessons.length} bài học · {topic.questions.length} câu hỏi
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#172B4D] text-balance">{topic.title}</h1>
            <p className="text-sm md:text-[15px] text-[#526480] max-w-3xl leading-relaxed">{topic.intro}</p>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE] shrink-0">
            <CompanionAvatar name={topic.companion} size={46} />
            <div className="text-xs">
              <div className="text-[#526480]">Đồng hành cùng</div>
              <div className="font-bold text-sm text-[#172B4D]">Bạn {topic.companion}</div>
            </div>
          </div>
        </div>

        {/* Workspace Tab Bar */}
        <div className="mt-5 pt-4 border-t border-[#DCE4EE] flex flex-wrap gap-2">
          {[
            { id: 'lesson', label: 'Bài học trực quan', icon: BookOpen },
            { id: 'quiz', label: 'Trắc nghiệm tương tác', icon: HelpCircle },
            { id: 'game', label: 'Mini Game ôn tập', icon: Gamepad2 },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setTab(t.id as TopicTab);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE] hover:bg-white'
                }`}
                style={active ? { backgroundColor: topic.accentHex } : undefined}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {tab === 'lesson' && (
        <div className="space-y-6 animate-pop">
          {/* Unified Lesson Switcher — syncs Illustration, Text & Video together */}
          {topic.lessons.length > 1 && (
            <div className="bg-white border border-[#DCE4EE] rounded-2xl p-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#526480] px-2 whitespace-nowrap">Chọn bài học:</span>
              {topic.lessons.map((l, idx) => {
                const active = activeLessonIdx === idx;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      setActiveLessonIdx(idx);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'text-white border-transparent'
                        : 'bg-[#F4F7FA] text-[#172B4D] border-[#DCE4EE] hover:bg-white'
                    }`}
                    style={active ? { backgroundColor: topic.accentHex } : undefined}
                  >
                    Bài {l.number}: {l.title}
                  </button>
                );
              })}
            </div>
          )}

          {/* 1. Illustrated Textbook Story Card (Image + Core Text together) */}
          <section className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-6 items-start">
              <div className="flex flex-col">
                <LessonIllustration
                  topicId={topic.id}
                  aspectClass="aspect-video"
                  className="rounded-xl"
                  showCaption
                  captionOverride={`Bài ${activeLesson.number}: ${activeLesson.title} (${activeLesson.pages})`}
                />
              </div>

              <div className="flex flex-col justify-between gap-4">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#DCE4EE]">
                    <h2 className="text-2xl font-bold text-[#172B4D] text-balance">
                      Bài {activeLesson.number}: {activeLesson.title}
                    </h2>
                    <span className="text-xs font-semibold text-[#526480] whitespace-nowrap">SGK {activeLesson.pages}</span>
                  </div>

                  <p className="text-sm md:text-[15px] text-[#526480] leading-relaxed">
                    <strong className="text-[#172B4D]">Mục tiêu bài học:</strong> {activeLesson.goal}
                  </p>

                  <div
                    className="p-4 rounded-xl border text-sm md:text-[15px] leading-relaxed text-[#172B4D]"
                    style={{ backgroundColor: topic.softBg, borderColor: topic.borderHex }}
                  >
                    <div className="text-xs font-bold mb-1" style={{ color: topic.accentHex }}>
                      Ghi nhớ nhanh
                    </div>
                    {activeLesson.keyTakeaway}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#DCE4EE] flex items-start gap-3">
                  <CompanionAvatar name={activeLesson.companion} size={40} />
                  <p className="text-sm text-[#172B4D] leading-relaxed">
                    <strong>Ví dụ thực tế ({activeLesson.companion}):</strong> {activeLesson.realLifeExample}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Illustrated Key Concept Cards (Picture + Bite-sized Text for every highlight) */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5" style={{ color: topic.accentHex }} />
              <h3 className="text-xl font-bold text-[#172B4D]">Kiến thức minh họa theo từng ý</h3>
            </div>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                activeLesson.highlights.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-4`}
            >
              {activeLesson.highlights.map((h) => (
                <div
                  key={h.label}
                  className="bg-white border border-[#DCE4EE] rounded-2xl p-4 flex flex-col gap-3 hover:border-[#94A3B8] transition-colors"
                >
                  <div
                    className="w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0"
                    style={{ backgroundColor: topic.softBg, borderColor: topic.borderHex }}
                  >
                    <LessonHighlightArt label={h.label} size={48} />
                  </div>
                  <div className="space-y-1">
                    <div className="text-base font-bold text-[#172B4D] leading-snug">{h.label}</div>
                    <p className="text-sm text-[#526480] leading-relaxed">{h.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Synced Video Bài Giảng (IT-Master) + Guided Study Steps */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-5 items-stretch">
            <TopicVideoSection
              topicId={topic.id}
              activeLessonNumber={activeLesson.number}
              accentHex={topic.accentHex}
              softBg={topic.softBg}
              borderHex={topic.borderHex}
            />

            <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2 pb-2.5 border-b border-[#DCE4EE]">
                  <PlayCircle className="w-5 h-5" style={{ color: topic.accentHex }} />
                  <h3 className="text-lg font-bold text-[#172B4D]">Vừa xem video, vừa ghi nhớ</h3>
                </div>
                <p className="text-sm text-[#526480] leading-relaxed">
                  Kết hợp đọc hình minh họa ở trên với video giảng bài giúp em hiểu sâu và nhớ bài lâu hơn:
                </p>
                <ol className="space-y-2.5 text-sm text-[#172B4D]">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                      style={{ backgroundColor: topic.accentHex }}
                    >
                      1
                    </span>
                    <span>Đọc nhanh khung <strong>Ghi nhớ nhanh</strong> và các thẻ hình minh họa của Bài {activeLesson.number}.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                      style={{ backgroundColor: topic.accentHex }}
                    >
                      2
                    </span>
                    <span>Bấm xem video giảng bài bên cạnh để quan sát thao tác mẫu trực tiếp trên màn hình.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                      style={{ backgroundColor: topic.accentHex }}
                    >
                      3
                    </span>
                    <span>Thực hành ngay ở <strong>Phòng thực hành trực quan</strong> phía dưới rồi thử sức câu hỏi trắc nghiệm!</span>
                  </li>
                </ol>
              </div>

              <div className="p-3 rounded-xl border text-xs leading-relaxed text-[#172B4D]" style={{ backgroundColor: topic.softBg, borderColor: topic.borderHex }}>
                <CheckCircle2 className="w-4 h-4 inline mr-1.5 -mt-0.5" style={{ color: topic.accentHex }} />
                Em có thể chuyển đổi qua lại giữa các bài ở thanh <strong>Chọn bài học</strong> phía trên để xem đồng bộ tranh, chữ và video.
              </div>
            </div>
          </section>

          {/* 4. Interactive visual lab */}
          {renderInteractiveLab()}

          {/* Bottom quick actions */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            {topic.id === 1 && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  onOpenTyping();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] font-semibold text-sm hover:bg-[#F4F7FA] whitespace-nowrap"
              >
                <Keyboard className="w-4 h-4 text-[#0284C7]" />
                Luyện gõ 10 ngón
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setTab('quiz');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm whitespace-nowrap"
              style={{ backgroundColor: topic.accentHex }}
            >
              <HelpCircle className="w-4 h-4" />
              Làm bài trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setTab('game');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-[#172B4D] font-semibold text-sm hover:bg-[#F4F7FA] whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4" />
              Chơi Mini Game
            </button>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <QuizView
          topic={topic}
          soundEnabled={soundEnabled}
          onComplete={onQuizComplete}
          onGoToGame={() => setTab('game')}
          onShareQuiz={onShareQuiz}
        />
      )}

      {tab === 'game' && (
        <div className="space-y-4 animate-pop">
          {renderMiniGame()}
        </div>
      )}
    </div>
  );
}
