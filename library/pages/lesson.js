const lessonMap = {
  background: "../assets/map/map-bg-enhanced.webp",
  nodeAssets: {
    locked: "../assets/map/node-locked.webp",
    active: "../assets/map/node-active.webp",
    completed: "../assets/map/node-completed.webp",
  },
  mascot: "../assets/mascot/mascot-idle.webp",
  chest: "../assets/map/node-chest.webp",
  nodes: [
    { id: "01", state: "locked", label: "Bài chưa hoàn thành" },
    { id: "02", state: "locked", label: "Bài chưa hoàn thành" },
    { id: "03", state: "locked", label: "Bài chưa hoàn thành" },
    { id: "04", state: "active", label: "Bài đang mở", mascot: true },
    { id: "05", state: "completed", label: "Bài đã hoàn thành" },
    { id: "06", state: "completed", label: "Bài đã hoàn thành" },
    { id: "07", state: "completed", label: "Bài đã hoàn thành" },
  ],
  chests: [
    { id: "01", label: "Rương bị khóa" },
    { id: "02", label: "Rương bị khóa" },
  ],
};

const mapNodePositionClasses = {
  "01": "top-[12.3%] left-[20.4%]",
  "02": "top-[26.5%] left-[12.2%]",
  "03": "top-[34%] left-[24%]",
  "04": "top-[34.5%] left-[40.3%]",
  "05": "top-[39%] left-[55%]",
  "06": "top-[47.6%] left-[67.6%]",
  "07": "top-[50.8%] left-[82.8%]",
};

const chestPositionClasses = {
  "01": "top-[13.34%] left-[6.65%]",
  "02": "top-[26.8%] left-[78.7%]",
};

const lockedNodeClasses = "brightness-[.42] saturate-[.48] opacity-[.88]";
const activeNodeClasses =
  "pointer-events-auto drop-shadow-[0_8px_12px_rgba(37,55,18,.32)] transition-[filter,transform] duration-[220ms] group-hover:z-[4] group-hover:brightness-[1.12] group-hover:drop-shadow-[0_8px_16px_rgba(146,255,78,.52)] group-hover:scale-[1.12] group-focus-visible:z-[4] group-focus-visible:brightness-[1.12] group-focus-visible:drop-shadow-[0_8px_16px_rgba(146,255,78,.52)] group-focus-visible:scale-[1.12]";
const completedNodeClasses =
  "pointer-events-auto saturate-[.92] brightness-100 transition-[filter,transform] duration-[220ms] hover:z-[4] hover:brightness-[1.12] hover:drop-shadow-[0_8px_16px_rgba(146,255,78,.52)] hover:scale-[1.12] focus-visible:z-[4] focus-visible:brightness-[1.12] focus-visible:drop-shadow-[0_8px_16px_rgba(146,255,78,.52)] focus-visible:scale-[1.12]";

function LessonMapApp() {
  const [zoom, setZoom] = React.useState(100);

  return (
    <section
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60"
      aria-label="Bản đồ học tập"
    >
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-white px-6 py-5 sm:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">
            Bài giảng
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Bản đồ học tập
          </h2>
        </div>
        <div
          className="flex items-center gap-2 rounded-2xl bg-slate-50 p-1.5"
          aria-label="Điều chỉnh kích thước bản đồ"
        >
          <button
            type="button"
            onClick={() => setZoom((current) => Math.max(70, current - 10))}
            disabled={zoom <= 70}
            aria-label="Thu nhỏ bản đồ"
            className="grid h-10 w-10 place-items-center rounded-xl text-xl font-semibold text-slate-700 transition hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>
          <span className="min-w-14 text-center text-sm font-semibold tabular-nums text-slate-600">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((current) => Math.min(150, current + 10))}
            disabled={zoom >= 150}
            aria-label="Phóng to bản đồ"
            className="grid h-10 w-10 place-items-center rounded-xl text-xl font-semibold text-slate-700 transition hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setZoom(100)}
            disabled={zoom === 100}
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-white hover:text-slate-800 disabled:cursor-default disabled:opacity-40"
          >
            Đặt lại
          </button>
        </div>
      </header>

      <div className="p-4 sm:p-7 lg:p-9">
        <div className="learning-map-ground relative isolate aspect-[16/9] min-h-[280px] w-full overflow-hidden rounded-xl sm:min-h-[360px]">
          <div
            className="absolute inset-0 transition-transform duration-200 motion-reduce:transition-none"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            <img
              className="absolute inset-0 block h-full w-full select-none object-cover [-webkit-user-drag:none]"
              src={lessonMap.background}
              alt=""
            />

            {lessonMap.nodes.map((node) => (
              <div
                key={node.id}
                className={`absolute z-[2] grid aspect-square w-[clamp(38px,4.8vw,72px)] -translate-x-1/2 -translate-y-1/2 place-items-center pointer-events-none ${
                  node.state === "locked"
                    ? lockedNodeClasses
                    : node.state === "active"
                      ? `group ${activeNodeClasses}`
                      : completedNodeClasses
                } ${mapNodePositionClasses[node.id]} max-[680px]:w-[clamp(34px,10vw,48px)] motion-reduce:transition-none`}
                aria-label={node.label}
              >
                <img
                  className="block h-full w-full select-none object-contain [-webkit-user-drag:none]"
                  src={lessonMap.nodeAssets[node.state]}
                  alt=""
                />
                {node.mascot && (
                  <img
                    className="absolute z-[3] bottom-[56%] left-1/2 h-auto w-[clamp(62px,7vw,104px)] -translate-x-1/2 object-contain drop-shadow-[0_6px_8px_rgba(37,55,18,.34)] pointer-events-auto transition-[filter,transform] duration-[220ms] group-hover:brightness-[1.1] group-hover:drop-shadow-[0_8px_14px_rgba(146,255,78,.48)] group-hover:scale-[1.08] group-focus-visible:brightness-[1.1] group-focus-visible:drop-shadow-[0_8px_14px_rgba(146,255,78,.48)] group-focus-visible:scale-[1.08] motion-reduce:transition-none"
                    src={lessonMap.mascot}
                    alt=""
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}

            {lessonMap.chests.map((chest) => (
              <button
                key={chest.id}
                className={`group absolute z-[2] grid aspect-square w-[clamp(38px,4.8vw,72px)] -translate-x-1/2 -translate-y-1/2 place-items-center appearance-none rounded-full border-0 bg-transparent p-0 brightness-[.42] saturate-[.48] opacity-[.88] pointer-events-none cursor-not-allowed transition-[filter,transform] duration-[220ms] ${chestPositionClasses[chest.id]} max-[680px]:w-[clamp(34px,10vw,48px)] motion-reduce:transition-none`}
                type="button"
                aria-label={chest.label}
                aria-disabled="true"
                disabled
              >
                <span
                  className="absolute z-[1] inset-[15%] scale-[.7] rounded-full bg-[rgba(255,218,82,.68)] opacity-0 blur-[18px] transition-[opacity,transform] duration-[220ms] group-hover:scale-[1.18] group-hover:opacity-100 group-focus-visible:scale-[1.18] group-focus-visible:opacity-100 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <img
                  className="relative z-[2] block h-full w-full select-none object-contain transition-[filter] duration-[220ms] motion-reduce:transition-none [-webkit-user-drag:none]"
                  src={lessonMap.chest}
                  alt=""
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

window.DataLessonLessonContent = LessonMapApp;
