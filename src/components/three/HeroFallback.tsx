/**
 * A pure CSS/SVG hero backdrop used when WebGL is unavailable or the 3D
 * scene fails to initialize. Mirrors the "Orbital Sentinel" aesthetic —
 * a glowing core wrapped in rotating orbital rings over a starfield — so
 * the hero still feels premium without a GPU.
 */

const RINGS = [
  { size: 260, duration: 26, reverse: false, color: "rgba(61,240,228,0.35)", sat: "#3DF0E4" },
  { size: 380, duration: 38, reverse: true, color: "rgba(21,214,200,0.22)", sat: "#15D6C8" },
  { size: 520, duration: 52, reverse: false, color: "rgba(255,77,77,0.18)", sat: "#FF4D4D" },
  { size: 680, duration: 72, reverse: true, color: "rgba(61,240,228,0.1)", sat: "#3DF0E4" },
];

export function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Starfield (layered radial gradients, slow drift) */}
      <div
        className="absolute inset-0 animate-[float_18s_ease-in-out_infinite] opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 20% 30%, #cfeeff, transparent), radial-gradient(1.5px 1.5px at 75% 20%, #fff, transparent), radial-gradient(1px 1px at 40% 70%, #9bfff7, transparent), radial-gradient(1.5px 1.5px at 85% 65%, #cfeeff, transparent), radial-gradient(1px 1px at 60% 45%, #fff, transparent), radial-gradient(1px 1px at 15% 85%, #9bfff7, transparent), radial-gradient(1.5px 1.5px at 90% 40%, #fff, transparent), radial-gradient(1px 1px at 50% 15%, #cfeeff, transparent)",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Central glow */}
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-plasma/15 blur-[120px]" />

      {/* Orbital system */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Core */}
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,240,228,0.5),rgba(2,27,26,0.9))] shadow-[0_0_60px_-5px_rgba(61,240,228,0.6)]">
          <div className="absolute inset-0 animate-pulse-glow rounded-full border border-plasma/40" />
        </div>

        {RINGS.map((ring) => (
          <div
            key={ring.size}
            className="absolute left-1/2 top-1/2 rounded-full border"
            style={{
              width: ring.size,
              height: ring.size,
              marginLeft: -ring.size / 2,
              marginTop: -ring.size / 2,
              borderColor: ring.color,
              animation: `spin-slow ${ring.duration}s linear infinite${ring.reverse ? " reverse" : ""}`,
            }}
          >
            {/* Satellite */}
            <span
              className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                backgroundColor: ring.sat,
                boxShadow: `0 0 12px 1px ${ring.sat}`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Faint scan sweep */}
      <div
        className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, rgba(61,240,228,0.12) 40deg, transparent 90deg)",
          animation: "spin-slow 12s linear infinite",
        }}
      />
    </div>
  );
}
