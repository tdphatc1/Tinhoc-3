import { useEffect, useRef, useState } from 'react';
import { Star, Trophy, RotateCcw, BookOpen, CheckCircle2, Download, Keyboard } from 'lucide-react';
import { AppProgress, TopicId } from '../types';
import { TOPICS } from '../data/curriculum';
import { EXAMS } from '../data/exams';
import { getTotalStars } from '../utils/storage';

interface Props {
  progress: AppProgress;
  onUpdateName: (name: string) => void;
  onResetAll: () => void;
  onOpenTopic: (topicId: TopicId) => void;
}

function getTierTitle(totalStars: number): string {
  if (totalStars >= 16) return 'Siêu Sao Tin Học 3';
  if (totalStars >= 10) return 'Hiệp Sĩ Tin Học Nhí';
  if (totalStars >= 4) return 'Nhà Khám Phá Chăm Chỉ';
  return 'Học Sinh Tin Học 3';
}

function drawCertificate(canvas: HTMLCanvasElement, progress: AppProgress, totalStars: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const name = progress.studentName.trim() || 'Học sinh Lớp 3';
  const tier = getTierTitle(totalStars);
  const completedExams = EXAMS.filter((e) => progress.exams[e.id].attempts > 0);
  const today = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  // Soft ivory background
  ctx.fillStyle = '#FFFDF7';
  ctx.fillRect(0, 0, w, h);

  // Subtle corner frame geometry
  ctx.strokeStyle = '#0284C7';
  ctx.lineWidth = 10;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  // Header badge strip
  ctx.fillStyle = '#EFF8FF';
  ctx.fillRect(80, 76, w - 160, 62);
  ctx.fillStyle = '#0369A1';
  ctx.font = '700 22px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIN HỌC 3  ·  KẾT NỐI TRI THỨC VỚI CUỘC SỐNG', w / 2, 115);

  // Title
  ctx.fillStyle = '#B45309';
  ctx.font = '800 58px "Baloo 2", sans-serif';
  ctx.fillText('GIẤY KHEN ĐIỆN TỬ', w / 2, 224);

  ctx.fillStyle = '#526480';
  ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Chúc mừng em', w / 2, 278);

  // Student Name
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 52px "Baloo 2", sans-serif';
  ctx.fillText(name, w / 2, 348);

  // Decorative underline
  ctx.strokeStyle = '#0284C7';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 230, 368);
  ctx.lineTo(w / 2 + 230, 368);
  ctx.stroke();

  // Award tier
  ctx.fillStyle = '#0284C7';
  ctx.font = '700 28px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`Danh hiệu: ${tier}`, w / 2, 422);

  // Summary boxes
  const boxY = 468;
  const boxH = 128;
  const gap = 28;
  const boxW = (w - 220 - gap * 2) / 3;
  const startX = 110;

  const stats = [
    { label: 'Tổng số sao', value: `${totalStars} / 18`, color: '#D97706' },
    { label: 'Đề tổng hợp đã làm', value: `${completedExams.length} / ${EXAMS.length}`, color: '#059669' },
    {
      label: 'Gõ phím tốt nhất',
      value: progress.typing.sessionsCompleted > 0 ? `${progress.typing.bestWpm} WPM` : 'Chưa luyện',
      color: '#0284C7',
    },
  ];

  stats.forEach((st, idx) => {
    const bx = startX + idx * (boxW + gap);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#DCE4EE';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, boxY, boxW, boxH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#526480';
    ctx.font = '600 18px "Be Vietnam Pro", sans-serif';
    ctx.fillText(st.label, bx + boxW / 2, boxY + 42);

    ctx.fillStyle = st.color;
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.fillText(st.value, bx + boxW / 2, boxY + 90);
  });

  // Encouragement message
  ctx.fillStyle = '#172B4D';
  ctx.font = '500 21px "Be Vietnam Pro", sans-serif';
  ctx.fillText(
    'Em đã chăm chỉ học tập, thực hành an toàn và khám phá thế giới số thật vui!',
    w / 2,
    654
  );

  // Date & companion signature
  ctx.fillStyle = '#526480';
  ctx.font = '500 18px "Be Vietnam Pro", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Ngày cấp: ${today}`, 110, 745);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0369A1';
  ctx.font = '700 20px "Baloo 2", sans-serif';
  ctx.fillText('Chúc mừng từ Minh, An & Khoa', w - 110, 745);
}

export function AchievementsView({ progress, onUpdateName, onResetAll, onOpenTopic }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const totalStars = getTotalStars(progress);
  const maxStars = TOPICS.length * 3;
  const pct = Math.round((totalStars / maxStars) * 100);
  const tier = getTierTitle(totalStars);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawCertificate(canvas, progress, totalStars);
  }, [progress, totalStars]);

  const handleDownloadCert = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawCertificate(canvas, progress, totalStars);
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    const slug = (progress.studentName.trim() || 'hoc-sinh-lop-3')
      .toLowerCase()
      .replace(/\s+/g, '-');
    a.href = dataUrl;
    a.download = `giay-khen-tin-hoc-3-${slug}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-pop">
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm">
            <Trophy className="w-5 h-5" />
            Bảng thành tích học tập · {tier}
          </div>
          <h1 className="text-3xl font-bold text-[#172B4D]">
            {progress.studentName ? `Thành tích của ${progress.studentName}` : 'Thành tích của em'}
          </h1>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <label htmlFor="student-name" className="text-sm text-[#526480] whitespace-nowrap">
              Tên trên giấy khen:
            </label>
            <input
              id="student-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Anh"
              className="px-3 py-1.5 rounded-lg border border-[#DCE4EE] text-sm text-[#172B4D] bg-[#F8FAFC] focus:bg-white max-w-[240px]"
            />
          </div>
        </div>

        <div className="flex items-center gap-5 p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] shrink-0">
          <div>
            <div className="text-xs font-semibold text-amber-800">Tổng số sao</div>
            <div className="text-3xl font-mono font-bold text-[#172B4D] tabular-nums mt-0.5">
              {totalStars} / {maxStars}
            </div>
            <div className="text-xs text-amber-900 mt-0.5 tabular-nums">Hoàn thành {pct}%</div>
          </div>
          <Star className="w-10 h-10 text-amber-500 fill-amber-400" />
        </div>
      </div>

      {/* Electronic Certificate Preview & Download */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#172B4D]">Giấy khen điện tử</h2>
            <p className="text-xs text-[#526480] mt-0.5">
              Nhập tên của em ở trên rồi tải ảnh giấy khen (.PNG) về máy để in hoặc gửi khoe bố mẹ, thầy cô!
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadCert}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D97706] text-white text-sm font-semibold hover:bg-[#B45309] whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            Tải giấy khen (.PNG)
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#DCE4EE] bg-[#FFFDF7]">
          <canvas
            ref={canvasRef}
            width={1200}
            height={800}
            className="w-full h-auto block"
            aria-label="Xem trước giấy khen điện tử Tin học 3"
          />
        </div>
      </div>

      {/* Topics Progress Table */}
      <div className="bg-white border border-[#DCE4EE] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#DCE4EE]">
          <h2 className="text-xl font-bold text-[#172B4D]">Tiến độ theo từng chủ đề</h2>
          <p className="text-sm text-[#526480]">Mỗi chủ đề có tối đa 3 sao: Xem bài học · Đạt ≥ 70% trắc nghiệm · Hoàn thành Mini Game.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE4EE] bg-[#F8FAFC] text-xs font-semibold text-[#526480]">
                <th className="py-3 px-4">Chủ đề</th>
                <th className="py-3 px-4 text-center">Bài học</th>
                <th className="py-3 px-4 text-center">Trắc nghiệm</th>
                <th className="py-3 px-4 text-center">Mini Game</th>
                <th className="py-3 px-4 text-right">Số sao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4EE] text-sm">
              {TOPICS.map((t) => {
                const tp = progress.topics[t.id];
                return (
                  <tr key={t.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onOpenTopic(t.id)}
                        className="text-left font-semibold text-[#172B4D] hover:text-[#0284C7]"
                      >
                        {t.code}: {t.shortTitle}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {tp.lessonVisited ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-xs">
                          <CheckCircle2 className="w-4 h-4" /> Đã xem
                        </span>
                      ) : (
                        <span className="text-xs text-[#64748B]">Chưa xem</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono tabular-nums text-xs">
                      {tp.quizCompleted ? `${tp.quizBestScore}/${tp.quizTotal}` : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono tabular-nums text-xs">
                      {tp.gameCompleted ? `${tp.gameBestScore} điểm` : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-0.5 tabular-nums">
                        {[0, 1, 2].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < tp.stars ? 'text-amber-500 fill-amber-400' : 'text-slate-200'}`}
                          />
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exam & Typing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 space-y-3">
          <h3 className="text-base font-bold text-[#172B4D]">Đề ôn tập tổng hợp</h3>
          <div className="space-y-2 text-sm">
            {EXAMS.map((ex) => {
              const rec = progress.exams[ex.id];
              return (
                <div key={ex.id} className="flex items-center justify-between border-b border-[#F1F5F9] last:border-b-0 pb-2 last:pb-0">
                  <span className="text-[#172B4D] font-medium">{ex.shortTitle}</span>
                  <span className="font-mono text-xs tabular-nums text-[#526480]">
                    {rec.attempts > 0 ? `${rec.bestScore}/${rec.total} câu (${((rec.bestScore / rec.total) * 10).toFixed(1)}đ)` : 'Chưa làm'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#DCE4EE] rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-5 h-5 text-[#0284C7]" />
            <h3 className="text-base font-bold text-[#172B4D]">Kỉ lục gõ phím 10 ngón</h3>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <div className="text-[11px] text-[#526480]">Tốc độ</div>
              <div className="font-mono font-bold text-lg text-[#0284C7] tabular-nums">{progress.typing.bestWpm}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <div className="text-[11px] text-[#526480]">Chính xác</div>
              <div className="font-mono font-bold text-lg text-emerald-700 tabular-nums">{progress.typing.bestAccuracy}%</div>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#DCE4EE]">
              <div className="text-[11px] text-[#526480]">Lượt luyện</div>
              <div className="font-mono font-bold text-lg text-[#172B4D] tabular-nums">{progress.typing.sessionsCompleted}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onOpenTopic(1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1]"
        >
          <BookOpen className="w-4 h-4" />
          Tiếp tục học bài
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCE4EE] bg-white text-sm font-medium text-[#526480] hover:text-rose-700 hover:border-rose-200"
          >
            <RotateCcw className="w-4 h-4" />
            Đặt lại tiến độ
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3.5 py-2 rounded-xl text-xs">
            <span className="text-rose-900 font-semibold">Xoá toàn bộ sao đã lưu?</span>
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setConfirmReset(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold"
            >
              Đồng ý
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-rose-900 font-semibold"
            >
              Huỷ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
