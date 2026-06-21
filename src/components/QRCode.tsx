import React, { useMemo } from 'react';

interface QRCodeProps {
  value: string;
  size?: number;
  className?: string;
}

export const QRCode: React.FC<QRCodeProps> = ({ value, size = 180, className = '' }) => {
  // Generate a seed-based mock QR pattern so different values produce different but stable codes!
  const qrGrid = useMemo(() => {
    // Basic hash helper to turn string into seed
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = value.charCodeAt(i) + ((hash << 5) - hash);
    }

    const gridSize = 15; // 15x15 mini QR pattern
    const grid: boolean[][] = [];

    // Simple pseudo-random number generator using the hash
    let rState = Math.abs(hash) || 3489104;
    const nextRandom = () => {
      rState = (rState * 9301 + 49297) % 233280;
      return rState / 233280;
    };

    for (let r = 0; r < gridSize; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < gridSize; c++) {
        // Core QR corner markers (finders) should always be drawn as solid bounding boxes
        const isFinderLeftTop = r < 4 && c < 4;
        const isFinderRightTop = r < 4 && c >= gridSize - 4;
        const isFinderLeftBottom = r >= gridSize - 4 && c < 4;

        if (isFinderLeftTop || isFinderRightTop || isFinderLeftBottom) {
          // Draw hollow finder patterns
          const localR = r < 4 ? r : (r >= gridSize - 4 ? r - (gridSize - 4) : r);
          const localC = c < 4 ? c : (c >= gridSize - 4 ? c - (gridSize - 4) : c);
          const isBorder = localR === 0 || localR === 3 || localC === 0 || localC === 3;
          const isCenter = localR === 1.5 || localR === 2 || (localR === 1 && localC === 1) || (localR === 1 && localC === 2) || (localR === 2 && localC === 1) || (localR === 2 && localC === 2);
          row.push(isBorder || isCenter);
        } else {
          // Add random dots biased to create QR look
          row.push(nextRandom() > 0.45);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [value]);

  return (
    <div
      className={`relative bg-white p-3 border-2 border-[#1C1917] shadow-sm inline-block ${className}`}
      style={{ width: size, height: size }}
      id={`qr-container-${value}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-[#1C1917]"
        fill="currentColor"
      >
        {/* Draw the generated dots */}
        {qrGrid.map((row, r) => {
          const size = 100 / row.length;
          return row.map((isFilled, c) => {
            if (!isFilled) return null;
            return (
              <rect
                key={`${r}-${c}`}
                x={c * size}
                y={r * size}
                width={size - 0.2}
                height={size - 0.2}
                rx={0.2}
                className="fill-[#1C1917] transition-all duration-300"
              />
            );
          });
        })}

        {/* Decorative inner lock scan focus line */}
        <rect
          x="33"
          y="33"
          width="34"
          height="34"
          className="stroke-[#78350F] fill-white"
          strokeWidth="1.5"
          rx="1"
        />
        {/* Simple visual Lock icon inside the center of QR */}
        <path
          d="M45 42V45H55V42C55 39.2 52.8 37 50 37C47.2 37 45 39.2 45 42ZM43 45H57V56H43V45ZM50 49C49.2 49 48.5 49.7 48.5 50.5C48.5 51.3 49.2 52 50 52C50.8 52 51.5 51.3 51.5 50.5C51.5 49.7 50.8 49 50 49Z"
          className="fill-[#1C1917]"
        />
      </svg>
      {/* Decorative corners simulating camera scanning HUD overlay */}
      <div className="absolute -top-0.5 -left-0.5 w-3 h-3 border-t-2 border-l-2 border-[#78350F]"></div>
      <div className="absolute -top-0.5 -right-0.5 w-3 h-3 border-t-2 border-r-2 border-[#78350F]"></div>
      <div className="absolute -bottom-0.5 -left-0.5 w-3 h-3 border-b-2 border-l-2 border-[#78350F]"></div>
      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 border-b-2 border-r-2 border-[#78350F]"></div>

      {/* Classic editorial scanning terracotta line */}
      <div className="absolute left-2 right-2 h-[1px] bg-[#78350F] opacity-75 rounded animate-bounce top-1/2"></div>
    </div>
  );
};
