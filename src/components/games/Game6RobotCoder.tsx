import { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw as TurnLeft, RotateCw as TurnRight, Play, Trash2 } from 'lucide-react';
import { playClick, playCorrect, playWrong, playVictory } from '../../utils/sound';
import { GameBanner, GameHud, GameVictoryCard } from './GamePrimitives';
import { GoalFlagSprite, PuddleSprite, RobotSprite, StorybookSprite } from './GameSprites';

type Dir = 0 | 1 | 2 | 3; // 0: Up, 1: Right, 2: Down, 3: Left
type Cmd = 'F' | 'L' | 'R';

interface Pos {
  x: number;
  y: number;
}

interface Level {
  id: number;
  title: string;
  size: number;
  start: Pos;
  startDir: Dir;
  goal: Pos;
  book?: Pos;
  obstacles: Pos[];
  hint: string;
}

const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Màn 1: Đi thẳng về đích',
    size: 4,
    start: { x: 0, y: 2 },
    startDir: 1,
    goal: { x: 3, y: 2 },
    obstacles: [],
    hint: 'Gợi ý: Rô-bốt đang quay sang phải, chỉ cần Tiến 1 ô ba lần!',
  },
  {
    id: 2,
    title: 'Màn 2: Rẽ góc về cờ (SGK Hình 83a)',
    size: 4,
    start: { x: 0, y: 3 },
    startDir: 0,
    goal: { x: 2, y: 1 },
    obstacles: [{ x: 0, y: 1 }],
    hint: 'Gợi ý: Tiến lên 1 ô, Quay phải, Tiến 2 ô, Quay trái, Tiến 1 ô!',
  },
  {
    id: 3,
    title: 'Màn 3: Nhặt sách rồi về đích (Hình 83b)',
    size: 4,
    start: { x: 0, y: 3 },
    startDir: 1,
    book: { x: 2, y: 3 },
    goal: { x: 2, y: 0 },
    obstacles: [{ x: 1, y: 1 }],
    hint: 'Gợi ý: Tiến 2 ô để lấy sách, Quay trái, rồi Tiến 3 ô về cờ đích!',
  },
  {
    id: 4,
    title: 'Màn 4: Tránh vũng nước & lấy sách',
    size: 5,
    start: { x: 0, y: 4 },
    startDir: 0,
    book: { x: 2, y: 2 },
    goal: { x: 4, y: 0 },
    obstacles: [
      { x: 0, y: 2 },
      { x: 3, y: 2 },
      { x: 2, y: 0 },
    ],
    hint: 'Gợi ý: Đi qua ô sách (cột 3 hàng 3) rồi tránh vũng nước để tới cờ!',
  },
];

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const ROT_DEG = [0, 90, 180, 270];

interface Props {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
}

export function Game6RobotCoder({ soundEnabled, onFinish }: Props) {
  const [phase, setPhase] = useState<'title' | 'playing' | 'over'>('title');
  const [lvlIdx, setLvlIdx] = useState(0);
  const [queue, setQueue] = useState<Cmd[]>([]);
  const [activeCmdIdx, setActiveCmdIdx] = useState<number | null>(null);
  const [robotPos, setRobotPos] = useState<Pos>(LEVELS[0].start);
  const [robotDir, setRobotDir] = useState<Dir>(LEVELS[0].startDir);
  const [hasBook, setHasBook] = useState(false);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('Ghép các lệnh bên dưới rồi bấm Chạy chương trình!');
  const [score, setScore] = useState(0);
  const timerRef = useRef<number | null>(null);

  const lvl = LEVELS[lvlIdx];

  const resetRobot = (levelObj: Level) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setRobotPos(levelObj.start);
    setRobotDir(levelObj.startDir);
    setHasBook(false);
    setRunning(false);
    setActiveCmdIdx(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startGame = () => {
    playClick(soundEnabled);
    setLvlIdx(0);
    setScore(0);
    setQueue([]);
    resetRobot(LEVELS[0]);
    setStatus('Ghép các lệnh bên dưới rồi bấm Chạy chương trình!');
    setPhase('playing');
  };

  const addCmd = (c: Cmd) => {
    if (running || queue.length >= 16) return;
    playClick(soundEnabled);
    setQueue((q) => [...q, c]);
  };

  const runProgram = () => {
    if (running || queue.length === 0) return;
    setRunning(true);
    let pos = { ...lvl.start };
    let dir = lvl.startDir;
    let pickedBook = false;
    setRobotPos(pos);
    setRobotDir(dir);
    setHasBook(false);
    setActiveCmdIdx(null);
    setStatus('Rô-bốt đang thực hiện từng bước lệnh...');

    let step = 0;
    const tick = () => {
      if (step >= queue.length) {
        setActiveCmdIdx(null);
        const atGoal = pos.x === lvl.goal.x && pos.y === lvl.goal.y;
        const bookOk = !lvl.book || pickedBook;
        if (atGoal && bookOk) {
          playCorrect(soundEnabled);
          const nextScore = score + 25;
          setScore(nextScore);
          setStatus(`Hoàn thành xuất sắc ${lvl.title}!`);
          timerRef.current = window.setTimeout(() => {
            if (lvlIdx + 1 < LEVELS.length) {
              const nextLvl = LEVELS[lvlIdx + 1];
              setLvlIdx((i) => i + 1);
              setQueue([]);
              resetRobot(nextLvl);
              setStatus('Màn mới! Hãy lập trình đường đi cho rô-bốt.');
            } else {
              playVictory(soundEnabled);
              setPhase('over');
              onFinish(nextScore);
            }
          }, 950);
        } else {
          playWrong(soundEnabled);
          setRunning(false);
          setStatus(atGoal && !bookOk ? 'Rô-bốt tới cờ rồi nhưng quên nhặt quyển sách! Hãy sửa lệnh nhé.' : 'Rô-bốt chưa về tới cờ đích. Thử chỉnh lại lệnh nhé!');
        }
        return;
      }

      const cmd = queue[step];
      setActiveCmdIdx(step);
      step += 1;
      if (cmd === 'L') {
        dir = ((dir + 3) % 4) as Dir;
        setRobotDir(dir);
      } else if (cmd === 'R') {
        dir = ((dir + 1) % 4) as Dir;
        setRobotDir(dir);
      } else {
        const nx = pos.x + DX[dir];
        const ny = pos.y + DY[dir];
        const hitWall = nx < 0 || ny < 0 || nx >= lvl.size || ny >= lvl.size;
        const hitObstacle = lvl.obstacles.some((o) => o.x === nx && o.y === ny);
        if (hitWall || hitObstacle) {
          playWrong(soundEnabled);
          setRunning(false);
          setActiveCmdIdx(null);
          setStatus(hitObstacle ? 'Ôi! Nếu đi vào vũng nước thì rô-bốt sẽ dừng lại. Thử rẽ tránh nhé!' : 'Ôi! Rô-bốt chạm mép sân rồi. Hãy kiểm tra lại bước lệnh!');
          return;
        }
        pos = { x: nx, y: ny };
        setRobotPos(pos);
        if (lvl.book && pos.x === lvl.book.x && pos.y === lvl.book.y) {
          pickedBook = true;
          setHasBook(true);
          playCorrect(soundEnabled);
        }
      }
      timerRef.current = window.setTimeout(tick, 340);
    };

    timerRef.current = window.setTimeout(tick, 240);
  };

  if (phase === 'title') {
    return (
      <div className="bg-white border border-[#DCE4EE] rounded-3xl overflow-hidden max-w-2xl mx-auto animate-pop">
        <GameBanner topicId={6} aspectClass="aspect-video" />
        <div className="p-6 sm:p-8 text-center">
          <div className="text-xs font-semibold text-[#059669]">Chủ đề 6 · Giải quyết vấn đề với sự trợ giúp của máy tính</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mt-1">Lập Trình Rô-bốt Về Đích</h3>
          <p className="text-sm text-[#526480] mt-2 max-w-md mx-auto leading-relaxed">
            Lấy cảm hứng từ trò chơi Rô-bốt (SGK trang 66, 70 &amp; 74). Vượt 4 màn sân vườn xanh mướt bằng các lệnh <strong>Tiến 1 ô</strong>, <strong>Quay trái</strong>, <strong>Quay phải</strong>!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#059669] text-white font-bold hover:bg-[#047857] transition-colors min-h-[48px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Bắt đầu lập trình
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <GameVictoryCard
        topicId={6}
        title="Lập trình viên nhí tài ba!"
        score={score}
        maxScore={LEVELS.length * 25}
        accentHex="#059669"
        buttonText="Chơi lại từ đầu"
        message="Em đã dẫn rô-bốt vượt cả 4 màn và nhận ngôi sao Mini Game Chủ đề 6!"
        onReplay={startGame}
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE4EE] rounded-3xl p-5 sm:p-6 max-w-4xl mx-auto space-y-4">
      <GameHud
        current={lvlIdx + 1}
        total={LEVELS.length}
        score={score}
        accentHex="#059669"
        label={lvl.title}
      />
      <p className="text-xs sm:text-sm text-[#526480]">{lvl.hint}</p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-5 items-start">
        {/* Garden Grid */}
        <div
          className="grid gap-1.5 bg-emerald-200/70 p-3 rounded-2xl border-2 border-emerald-400 aspect-square max-w-[356px] w-full mx-auto shadow-inner"
          style={{ gridTemplateColumns: `repeat(${lvl.size}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: lvl.size * lvl.size }).map((_, cellIdx) => {
            const x = cellIdx % lvl.size;
            const y = Math.floor(cellIdx / lvl.size);
            const isChecker = (x + y) % 2 === 0;
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isGoal = lvl.goal.x === x && lvl.goal.y === y;
            const isBook = lvl.book && !hasBook && lvl.book.x === x && lvl.book.y === y;
            const isObstacle = lvl.obstacles.some((o) => o.x === x && o.y === y);

            return (
              <div
                key={cellIdx}
                className={`rounded-xl border flex items-center justify-center relative overflow-hidden ${
                  isObstacle
                    ? 'bg-sky-100 border-sky-300'
                    : isGoal
                      ? 'bg-amber-50 border-amber-300'
                      : isChecker
                        ? 'bg-emerald-50 border-emerald-200'
                        : 'bg-white border-emerald-200'
                }`}
              >
                {isObstacle && <PuddleSprite size={lvl.size === 5 ? 38 : 48} />}
                {isGoal && !isRobot && (
                  <div className="animate-float-soft">
                    <GoalFlagSprite size={lvl.size === 5 ? 40 : 50} />
                  </div>
                )}
                {isBook && !isRobot && (
                  <div className="animate-twinkle">
                    <StorybookSprite size={lvl.size === 5 ? 38 : 46} />
                  </div>
                )}
                {isRobot && (
                  <div
                    className="flex items-center justify-center transition-transform duration-200"
                    style={{ transform: `rotate(${ROT_DEG[robotDir]}deg)` }}
                    aria-label="Rô-bốt"
                  >
                    <RobotSprite size={lvl.size === 5 ? 42 : 54} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Command Builder */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={running}
              onClick={() => addCmd('F')}
              className="p-3 rounded-xl border-2 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-bold text-xs flex flex-col items-center gap-1.5 min-h-[70px] justify-center active:translate-y-0.5 transition-all"
            >
              <ArrowUp className="w-5 h-5" />
              Tiến 1 ô
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => addCmd('L')}
              className="p-3 rounded-xl border-2 border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 font-bold text-xs flex flex-col items-center gap-1.5 min-h-[70px] justify-center active:translate-y-0.5 transition-all"
            >
              <TurnLeft className="w-5 h-5" />
              Quay trái
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => addCmd('R')}
              className="p-3 rounded-xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-xs flex flex-col items-center gap-1.5 min-h-[70px] justify-center active:translate-y-0.5 transition-all"
            >
              <TurnRight className="w-5 h-5" />
              Quay phải
            </button>
          </div>

          <div className="min-h-[104px] p-3.5 rounded-2xl bg-[#F4F7FA] border border-[#DCE4EE]">
            <div className="text-xs font-semibold text-[#526480] mb-2">Dãy lệnh đã chọn ({queue.length}/16):</div>
            {queue.length === 0 ? (
              <div className="text-xs text-[#64748B]">Chưa có lệnh nào — hãy bấm các nút ở trên!</div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {queue.map((c, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-transform ${
                      activeCmdIdx === i ? 'ring-2 ring-[#059669] scale-110' : ''
                    } ${
                      c === 'F'
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                        : c === 'L'
                          ? 'bg-sky-100 border-sky-300 text-sky-900'
                          : 'bg-amber-100 border-amber-300 text-amber-900'
                    }`}
                  >
                    {c === 'F' ? '↑ Tiến' : c === 'L' ? '↺ Trái' : '↻ Phải'}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={running || queue.length === 0}
              onClick={runProgram}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#047857] disabled:opacity-50 min-h-[46px]"
            >
              <Play className="w-4 h-4 fill-white" />
              Chạy chương trình
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                playClick(soundEnabled);
                setQueue((q) => q.slice(0, -1));
              }}
              className="px-3.5 py-2.5 rounded-xl border border-[#DCE4EE] bg-white text-sm font-semibold text-[#172B4D] hover:bg-[#F4F7FA]"
            >
              Xoá cuối
            </button>
            <button
              type="button"
              disabled={running}
              onClick={() => {
                playClick(soundEnabled);
                setQueue([]);
                resetRobot(lvl);
              }}
              className="px-3 py-2.5 rounded-xl border border-[#FECACA] bg-white text-rose-700 hover:bg-rose-50"
              aria-label="Xoá hết lệnh"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-sm font-medium text-[#172B4D]">
            {status}
          </div>
        </div>
      </div>
    </div>
  );
}
