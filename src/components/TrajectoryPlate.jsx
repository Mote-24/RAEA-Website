/* Illustrative flight-profile plate. Geometry, not a picture: axes, ticks,
   a traced path, and labelled stations. Drawn once on arrival. */
export default function TrajectoryPlate({ className = "" }) {
  const stations = [
    { x: 40, y: 300, label: "Launch", dx: 26 },
    { x: 168, y: 158, label: "Burnout" },
    { x: 300, y: 92, label: "Apogee" },
    { x: 452, y: 214, label: "Recovery" },
  ];

  return (
    <figure className={className}>
      <svg
        viewBox="0 0 520 340"
        className="h-auto w-full text-ink-300"
        fill="none"
        role="img"
        aria-label="Illustrative rocket flight profile: launch, burnout, apogee, recovery."
      >
        {/* Axes */}
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path d="M40 20V300H500" />
          {[300, 244, 188, 132, 76, 20].map((y) => (
            <path key={y} d={`M36 ${y}h8`} />
          ))}
          {[40, 132, 224, 316, 408, 500].map((x) => (
            <path key={x} d={`M${x} 300v8`} />
          ))}
        </g>

        {/* Reference altitude */}
        <path
          d="M40 92H500"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.75"
        />

        {/* Flight path */}
        <path
          className="trace"
          style={{ "--len": 760 }}
          d="M40 300C82 226 118 176 168 158c48-18 92-38 132-66 44 34 60 84 88 116 20 24 44 38 72 44"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Stations */}
        {stations.map((s) => (
          <g key={s.label}>
            <circle cx={s.x} cy={s.y} r="3.5" fill="#0B1F3A" stroke="none" />
            <path
              d={`M${s.x} ${s.y}v${s.y > 200 ? -22 : -18}`}
              stroke="#0B1F3A"
              strokeWidth="1"
              opacity="0.4"
            />
            <text
              stroke="none"
              x={s.x + (s.dx || 0)}
              y={s.y - (s.y > 200 ? 28 : 24)}
              textAnchor={s.dx ? "start" : "middle"}
              fill="#0B1F3A"
              className="notation"
              style={{ fontSize: 10, letterSpacing: "0.14em" }}
            >
              {s.label.toUpperCase()}
            </text>
          </g>
        ))}

        <text x="500" y="326" textAnchor="end" stroke="none" fill="#4A6285" style={{ fontSize: 10, letterSpacing: "0.14em" }}>
          RANGE →
        </text>
        <text
          x="14"
          y="24"
          stroke="none"
          fill="#4A6285"
          style={{ fontSize: 10, letterSpacing: "0.14em" }}
        >
          ALT
        </text>
      </svg>
      <figcaption className="notation-lc mt-4 text-ink-500">
        Fig. 1 — Flight profile, illustrative. Not flight data.
      </figcaption>
    </figure>
  );
}
