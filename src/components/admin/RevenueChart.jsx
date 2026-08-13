'use client';

const WEEK_DATA = [
  { day: 'Mon', revenue: 8500 },
  { day: 'Tue', revenue: 12200 },
  { day: 'Wed', revenue: 9800 },
  { day: 'Thu', revenue: 15400 },
  { day: 'Fri', revenue: 18700 },
  { day: 'Sat', revenue: 21300 },
  { day: 'Sun', revenue: 16500 },
];

export default function RevenueChart() {
  const max = Math.max(...WEEK_DATA.map(d => d.revenue));
  const chartH = 160;
  const barW = 32;
  const gap = 16;
  const totalW = WEEK_DATA.length * (barW + gap) - gap;

  return (
    <div style={{ width: '100%' }}>
      <svg width="100%" viewBox={`0 0 ${totalW + 40} ${chartH + 48}`} preserveAspectRatio="xMidYMid meet">
        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = 8 + (1 - ratio) * chartH;
          return (
            <g key={i}>
              <line x1={0} y1={y} x2={totalW + 40} y2={y}
                stroke="rgba(74,4,4,0.06)" strokeWidth={1} strokeDasharray="4 4" />
              <text x={totalW + 42} y={y + 4} fontSize={9} fill="rgba(74,4,4,0.35)" textAnchor="start">
                ₹{((ratio * max) / 1000).toFixed(0)}k
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {WEEK_DATA.map((d, i) => {
          const x = i * (barW + gap);
          const barH = Math.max(4, (d.revenue / max) * chartH);
          const y = 8 + chartH - barH;

          return (
            <g key={d.day}>
              {/* Bar background */}
              <rect x={x} y={8} width={barW} height={chartH} rx={6} fill="rgba(74,4,4,0.03)" />
              {/* Bar fill */}
              <rect x={x} y={y} width={barW} height={barH} rx={6}
                fill="url(#barGradient)" />
              {/* Value label */}
              <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize={9} fontWeight={700} fill="#4A0404">
                ₹{(d.revenue / 1000).toFixed(1)}k
              </text>
              {/* Day label */}
              <text x={x + barW / 2} y={chartH + 28} textAnchor="middle" fontSize={11} fill="rgba(74,4,4,0.5)" fontWeight={500}>
                {d.day}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A0404" />
            <stop offset="100%" stopColor="rgba(74,4,4,0.5)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
