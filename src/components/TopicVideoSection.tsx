import { PlayCircle, ExternalLink } from 'lucide-react';
import { TopicId } from '../types';
import { TOPIC_VIDEOS } from '../data/videos';

interface TopicVideoSectionProps {
  topicId: TopicId;
  activeLessonNumber: number;
  accentHex: string;
  softBg: string;
  borderHex: string;
}

export function TopicVideoSection({
  topicId,
  activeLessonNumber,
  accentHex,
  softBg,
  borderHex,
}: TopicVideoSectionProps) {
  const videos = TOPIC_VIDEOS[topicId];
  const lessonLabel = `Bài ${activeLessonNumber}`;
  const current = videos.find((v) => v.lessonRef === lessonLabel) ?? videos[0];

  if (!current) return null;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${current.youtubeId}?rel=0&modestbranding=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${current.youtubeId}`;

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-2xl p-4 md:p-5 flex flex-col gap-3.5 h-full">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 mt-0.5"
            style={{ backgroundColor: softBg, borderColor: borderHex, color: accentHex }}
          >
            <PlayCircle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[#172B4D] leading-snug truncate">{current.title}</h3>
            <p className="text-xs text-[#526480] mt-0.5">
              Nguồn: <strong className="text-[#172B4D]">{current.channel}</strong> · {current.lessonRef}
            </p>
          </div>
        </div>

        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE4EE] bg-[#F4F7FA] text-xs font-semibold text-[#172B4D] hover:bg-white whitespace-nowrap shrink-0"
        >
          YouTube
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* 16:9 Responsive YouTube Embed */}
      <div className="rounded-xl overflow-hidden border border-[#DCE4EE] bg-slate-900 aspect-video w-full">
        <iframe
          key={current.youtubeId}
          src={embedUrl}
          title={current.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <p className="text-xs text-[#526480] leading-relaxed">{current.description}</p>
    </div>
  );
}
