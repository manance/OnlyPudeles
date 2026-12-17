const WAVE = "M0 100 Q150 0 300 100 T600 100 T900 100 T1200 100 T1500 100 T1800 100 T2100 100 T2400 100 V200 H0 Z";

const LAYERS = [
  { height: "h-full", fill: "fill-blue-300/60", animation: "wave 18s linear infinite" },
  { height: "h-3/4", fill: "fill-blue-400/60", animation: "wave 12s linear infinite reverse" },
  { height: "h-1/2", fill: "fill-blue-500/60", animation: "wave 8s linear infinite" },
];

export default function Waves() {
  return (
    <div className="pointer-events-none fixed z-0 bottom-0 left-0 h-48 w-full overflow-hidden">
      {LAYERS.map((layer, i) => (
        <svg
          key={i}
          viewBox="0 0 2400 200"
          preserveAspectRatio="none"
          className={`absolute bottom-0 left-0 w-[200%] ${layer.height} ${layer.fill}`}
          style={{ animation: layer.animation }}
        >
          <path d={WAVE} />
        </svg>
      ))}
    </div>
  );
}