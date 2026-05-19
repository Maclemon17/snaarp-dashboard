// Simplified SVG world map with pin markers for active countries
// No external dependency — pure SVG paths

interface Pin {
  country: string;
  x: number;
  y: number;
  color: string;
  label?: string;
}

const PINS: Pin[] = [
  { country: 'United Kingdom', x: 236, y: 88,  color: '#4f6ef7', label: 'Stanley' },
  { country: 'Nigeria',        x: 248, y: 155, color: '#22c55e', label: 'Sammy' },
  { country: 'UAE',            x: 318, y: 128, color: '#ef4444' },
  { country: 'Canada',         x: 100, y: 85,  color: '#f59e0b' },
  { country: 'USA',            x: 110, y: 110, color: '#4f6ef7', label: 'Orman' },
];

// Simplified world landmass paths (low-poly approximation)
const LAND_PATH = `
M 30 90 L 60 80 L 80 70 L 100 65 L 120 68 L 140 72 L 150 78 L 155 90
L 160 100 L 155 110 L 140 115 L 120 110 L 100 118 L 80 122 L 60 115
L 40 108 Z
M 165 78 L 195 70 L 215 65 L 235 62 L 255 65 L 270 72 L 280 80 L 290 88
L 295 100 L 290 112 L 278 118 L 260 115 L 240 112 L 220 118 L 205 122
L 190 115 L 175 108 L 165 96 Z
M 295 85 L 330 78 L 360 74 L 390 78 L 415 85 L 430 95 L 435 108
L 428 122 L 410 128 L 385 125 L 355 122 L 328 118 L 305 112 L 295 100 Z
M 440 80 L 465 76 L 490 78 L 510 84 L 520 95 L 515 108 L 500 115
L 478 112 L 455 108 L 442 98 Z
M 50 130 L 75 125 L 95 130 L 110 140 L 112 155 L 100 165 L 80 168
L 58 162 L 45 150 L 46 138 Z
M 230 132 L 260 128 L 285 132 L 300 142 L 302 158 L 288 170 L 265 175
L 242 170 L 228 158 L 228 144 Z
M 315 128 L 345 124 L 370 128 L 385 140 L 382 158 L 368 168 L 348 170
L 328 165 L 316 152 L 314 138 Z
M 380 148 L 408 144 L 428 150 L 438 164 L 432 178 L 415 185 L 395 182
L 378 172 L 376 158 Z
`;

export default function WorldMap() {
  return (
    <div className="w-full h-36 rounded-xl border border-[var(--color-border)] overflow-hidden relative" style={{ background: '#eef3fb' }}>
      <svg
        viewBox="0 0 560 200"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="World map showing active user locations"
      >
        {/* Ocean */}
        <rect width="560" height="200" fill="#dce9f8" />

        {/* Grid lines */}
        {[0,1,2,3,4].map(i => (
          <line key={`h${i}`} x1="0" y1={40 * i + 20} x2="560" y2={40 * i + 20} stroke="#c8d9ef" strokeWidth="0.5" />
        ))}
        {[0,1,2,3,4,5,6,7].map(i => (
          <line key={`v${i}`} x1={70 * i} y1="0" x2={70 * i} y2="200" stroke="#c8d9ef" strokeWidth="0.5" />
        ))}

        {/* Land masses */}
        <path d={LAND_PATH} fill="#c2d4e8" stroke="#b0c4de" strokeWidth="0.5" />

        {/* Country pins */}
        {PINS.map((pin) => (
          <g key={pin.country}>
            {/* Shadow */}
            <ellipse cx={pin.x} cy={pin.y + 14} rx="5" ry="2" fill="rgba(0,0,0,0.15)" />
            {/* Pin body */}
            <path
              d={`M ${pin.x} ${pin.y + 14} C ${pin.x - 6} ${pin.y + 6}, ${pin.x - 6} ${pin.y - 4}, ${pin.x} ${pin.y - 8} C ${pin.x + 6} ${pin.y - 4}, ${pin.x + 6} ${pin.y + 6}, ${pin.x} ${pin.y + 14} Z`}
              fill={pin.color}
              stroke="white"
              strokeWidth="1"
            />
            {/* Pin dot */}
            <circle cx={pin.x} cy={pin.y - 2} r="2.5" fill="white" />
            {/* Label bubble */}
            {pin.label && (
              <g>
                <rect x={pin.x + 8} y={pin.y - 14} width={pin.label.length * 6 + 8} height={16} rx={4} fill={pin.color} />
                <text x={pin.x + 12} y={pin.y - 3} fontSize="9" fill="white" fontFamily="system-ui, sans-serif" fontWeight="500">
                  {pin.label}
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
