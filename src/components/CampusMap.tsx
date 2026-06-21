import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { MapPin, Info, Layers, Building } from 'lucide-react';
import { BUILDINGS } from '../mockData';

interface CampusMapProps {
  onSelectBuilding: (buildingName: string) => void;
  selectedBuilding: string | null;
}

export const CampusMap: React.FC<CampusMapProps> = ({ onSelectBuilding, selectedBuilding }) => {
  const { lockers } = useAppState();
  const [activeFloor, setActiveFloor] = useState<number>(1);

  // Helper to count lockers in each building
  const getBuildingStats = (buildingName: string) => {
    const bLockers = lockers.filter(l => l.building === buildingName);
    const available = bLockers.filter(l => l.status === 'available').length;
    const total = bLockers.length;
    const occupied = bLockers.filter(l => l.status === 'occupied' || l.status === 'reserved').length;
    return { available, total, occupied };
  };

  return (
    <div className="bg-[#FAF9F5] border-2 border-[#1C1917] p-4 shadow-sm text-[#1C1917]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-serif font-black text-lg text-[#1C1917] flex items-center gap-2">
            <Building className="w-5 h-5 text-[#78350F]" />
            Plano del Campus SmartLocker
          </h3>
          <p className="text-xs text-stone-550 mt-0.5 font-serif italic">
            Selecciona un pabellón para activar el filtro de casilleros en tiempo real.
          </p>
        </div>

        {/* Floor Switcher */}
        <div className="flex bg-white p-1 border border-stone-300 w-fit self-end">
          <button
            onClick={() => setActiveFloor(1)}
            className={`px-3 py-1 text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 1 ? 'bg-[#1C1917] text-white' : 'text-stone-400 hover:text-stone-800'
            }`}
          >
            PISO 1
          </button>
          <button
            onClick={() => setActiveFloor(2)}
            className={`px-3 py-1 text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 2 ? 'bg-[#1C1917] text-white' : 'text-stone-400 hover:text-stone-800'
            }`}
          >
            PISO 2
          </button>
        </div>
      </div>

      {/* SVG Campus Map Canvas */}
      <div className="relative bg-white border border-stone-350 p-2 overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 500 320"
          className="w-full max-w-[500px] h-auto text-slate-600 font-sans"
        >
          {/* Grid lines pattern for blueprints feel */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(28, 25, 23, 0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Campus Roads / Paths */}
          <path
            d="M 50 160 Q 250 160 450 160 M 250 50 L 250 270"
            fill="none"
            stroke="rgba(214, 211, 209, 0.4)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M 50 160 Q 250 160 450 160 M 250 50 L 250 270"
            fill="none"
            stroke="rgba(120, 53, 15, 0.15)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Green zones / Gardens */}
          <circle cx="100" cy="80" r="40" className="fill-[#E1EAD8]/50 stroke-[#A5B89B]/40" strokeWidth="1.5" />
          <circle cx="400" cy="240" r="35" className="fill-[#E1EAD8]/50 stroke-[#A5B89B]/40" strokeWidth="1.5" />
          <rect x="290" y="60" width="120" height="40" rx="4" className="fill-[#E1EAD8]/40 stroke-[#A5B89B]/30" strokeWidth="1.5" />

          {/* Central Fountain */}
          <circle cx="250" cy="160" r="16" className="fill-[#E1F1F6] stroke-[#6EA7B7]" strokeWidth="2" />
          <circle cx="250" cy="160" r="5" className="fill-[#1C1917]" />

          {/* 1. Pabellón Arquitectura Shape (Top Left) */}
          <g
            className="cursor-pointer transition-all hover:opacity-95 group"
            onClick={() => onSelectBuilding('Pabellón B (Arquitectura)')}
          >
            <rect
              x="40"
              y="40"
              width="130"
              height="80"
              className={`transition-all duration-300 ${
                selectedBuilding === 'Pabellón B (Arquitectura)'
                  ? 'fill-[#FAF3E8] stroke-[#78350F] stroke-[2.5px]'
                  : 'fill-white stroke-stone-300 hover:stroke-[#1C1917] stroke-[1px]'
              }`}
            />
            {/* Building Code HUD */}
            <text x="50" y="65" className="fill-stone-500 font-mono text-[9px] font-bold">PABELLÓN B</text>
            <text x="50" y="85" className="fill-[#1C1917] font-serif font-black text-[12px]">Arquitectura</text>
            <text x="50" y="105" className="fill-[#78350F] font-mono text-[9px] font-bold">
              {getBuildingStats('Pabellón B (Arquitectura)').available} Libres
            </text>

            {/* Micro Dot indicators of physical lockers */}
            <circle cx="60" cy="48" r="3" className={activeFloor === 1 ? 'fill-[#455E4F]' : 'fill-stone-200'} />
            <circle cx="70" cy="48" r="3" className={activeFloor === 1 ? 'fill-[#9B744A]' : 'fill-stone-200'} />
            <circle cx="80" cy="48" r="3" className="fill-[#8E4A4A]" />
          </g>

          {/* 2. Pabellón Ingeniería Shape (Top Right) */}
          <g
            className="cursor-pointer transition-all hover:opacity-95 text-stone-900"
            onClick={() => onSelectBuilding('Pabellón A (Ingeniería)')}
          >
            <rect
              x="310"
              y="40"
              width="140"
              height="80"
              className={`transition-all duration-300 ${
                selectedBuilding === 'Pabellón A (Ingeniería)'
                  ? 'fill-[#FAF3E8] stroke-[#78350F] stroke-[2.5px]'
                  : 'fill-white stroke-stone-300 hover:stroke-[#1C1917] stroke-[1px]'
              }`}
            />
            <text x="320" y="65" className="fill-stone-500 font-mono text-[9px] font-bold">PABELLÓN A</text>
            <text x="320" y="85" className="fill-[#1C1917] font-serif font-black text-[12px]">Ingeniería</text>
            <text x="320" y="105" className="fill-[#78350F] font-mono text-[9px] font-bold">
              {getBuildingStats('Pabellón A (Ingeniería)').available} Libres
            </text>

            <circle cx="330" cy="48" r="3" className="fill-[#455E4F]" />
            <circle cx="340" cy="48" r="3" className="fill-[#9B744A]" />
            <circle cx="350" cy="48" r="3" className="fill-[#8E4A4A]" />
          </g>

          {/* 3. Biblioteca Central Shape (Bottom Left) */}
          <g
            className="cursor-pointer transition-all hover:opacity-95"
            onClick={() => onSelectBuilding('Biblioteca Central')}
          >
            <rect
              x="40"
              y="200"
              width="140"
              height="85"
              className={`transition-all duration-300 ${
                selectedBuilding === 'Biblioteca Central'
                  ? 'fill-[#FAF3E8] stroke-[#78350F] stroke-[2.5px]'
                  : 'fill-white stroke-stone-300 hover:stroke-[#1C1917] stroke-[1px]'
              }`}
            />
            <text x="50" y="225" className="fill-stone-500 font-mono text-[9px] font-bold">BIBLIOTECA</text>
            <text x="50" y="245" className="fill-[#1C1917] font-serif font-black text-[12px]">Bib. Central</text>
            <text x="50" y="265" className="fill-[#78350F] font-mono text-[9px] font-bold">
              {getBuildingStats('Biblioteca Central').available} Libres
            </text>

            <circle cx="60" cy="210" r="3" className="fill-[#455E4F]" />
            <circle cx="70" cy="210" r="3" className="fill-[#8E4A4A]" />
          </g>

          {/* 4. Complejo Polideportivo Shape (Bottom Right) */}
          <g
            className="cursor-pointer transition-all hover:opacity-95"
            onClick={() => onSelectBuilding('Complejo Polideportivo')}
          >
            <rect
              x="310"
              y="200"
              width="140"
              height="85"
              className={`transition-all duration-300 ${
                selectedBuilding === 'Complejo Polideportivo'
                  ? 'fill-[#FAF3E8] stroke-[#78350F] stroke-[2.5px]'
                  : 'fill-white stroke-stone-300 hover:stroke-[#1C1917] stroke-[1px]'
              }`}
            />
            <text x="320" y="225" className="fill-stone-500 font-mono text-[9px] font-bold">ESTADIO DEP</text>
            <text x="320" y="245" className="fill-[#1C1917] font-serif font-black text-[12px]">Polideportivo</text>
            <text x="320" y="265" className="fill-[#78350F] font-mono text-[9px] font-bold">
              {getBuildingStats('Complejo Polideportivo').available} Libres
            </text>

            <circle cx="330" cy="210" r="3" className="fill-[#455E4F]" />
            <circle cx="340" cy="210" r="3" className="fill-[#455E4F]" />
          </g>

          {/* Pin overlays on active filter */}
          {selectedBuilding === 'Pabellón B (Arquitectura)' && <path d="M 105 30 L 105 45 M 105 30 A 5 5 0 1 1 104.99 30" fill="none" stroke="#78350F" strokeWidth="2.5" />}
          {selectedBuilding === 'Pabellón A (Ingeniería)' && <path d="M 380 30 L 380 45 M 380 30 A 5 5 0 1 1 379.99 30" fill="none" stroke="#78350F" strokeWidth="2.5" />}
          {selectedBuilding === 'Biblioteca Central' && <path d="M 110 190 L 110 205 M 110 190 A 5 5 0 1 1 109.99 190" fill="none" stroke="#78350F" strokeWidth="2.5" />}
          {selectedBuilding === 'Complejo Polideportivo' && <path d="M 380 190 L 380 205 M 380 190 A 5 5 0 1 1 379.99 190" fill="none" stroke="#78350F" strokeWidth="2.5" />}
        </svg>

        {/* Legend Overlay */}
        <div className="absolute bottom-2 left-2 bg-white/95 border border-stone-300 px-2.5 py-1.5 flex gap-3 text-[9px] text-stone-700 font-mono font-bold">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-none bg-[#455E4F] inline-block"></span>
            <span>Disponible</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-none bg-[#9B744A] inline-block"></span>
            <span>Reservado</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-none bg-[#1C1917] inline-block"></span>
            <span>Ocupado</span>
          </div>
        </div>
      </div>

      {/* Building Filter Reset Alert */}
      {selectedBuilding && (
        <div className="mt-3 flex items-center justify-between bg-stone-100 border border-stone-300 p-2 text-xs text-[#1C1917]">
          <span className="flex items-center gap-1.5 font-sans font-medium">
            <Info className="w-4 h-4 text-[#78350F]" />
            Filtrado actual: <strong className="font-serif font-bold text-[#78350F]">{selectedBuilding}</strong>
          </span>
          <button
            onClick={() => onSelectBuilding('')}
            className="text-stone-500 hover:text-stone-950 font-mono font-bold font-serif cursor-pointer"
          >
            [X] Quitar Filtro
          </button>
        </div>
      )}
    </div>
  );
};
