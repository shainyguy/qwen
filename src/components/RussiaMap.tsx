import { motion } from 'framer-motion';
import { useState } from 'react';
import { partners } from '../config/partners';

interface TooltipData {
  x: number;
  y: number;
  partner: typeof partners[0];
}

export const RussiaMap: React.FC = () => {
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  // Simplified Russia map SVG with partner markers
  return (
    <div className="relative w-full h-[600px] bg-gradient-to-b from-blue-50 to-white rounded-3xl overflow-hidden">
      {/* Simplified Russia outline */}
      <svg viewBox="0 0 1000 500" className="w-full h-full">
        {/* Basic Russia shape approximation */}
        <path
          d="M50,200 Q100,150 200,180 L300,160 L400,170 L500,150 L600,160 L700,140 L800,150 L900,160 L950,200 L900,250 L800,280 L700,260 L600,280 L500,260 L400,280 L300,260 L200,280 L100,260 Z"
          fill="#e5e7eb"
          stroke="#d1d5db"
          strokeWidth="2"
        />
        
        {/* Partner markers */}
        {partners.map((partner, index) => {
          // Normalize coordinates for display
          const x = ((partner.lng + 30) / 70) * 900 + 50;
          const y = ((70 - partner.lat) / 30) * 400 + 50;
          
          if (x < 0 || x > 1000 || y < 0 || y > 500) return null;
          
          return (
            <g key={partner.id}>
              <circle
                cx={x}
                cy={y}
                r="6"
                className="fill-red-500 cursor-pointer"
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setTooltip({
                    x: rect.left + rect.width / 2,
                    y: rect.top,
                    partner,
                  });
                }}
                onMouseLeave={() => setTooltip(null)}
              >
                <animate
                  attributeName="r"
                  values="6;8;6"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.6;1;0.6"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                cx={x}
                cy={y}
                r="12"
                className="fill-red-300"
                opacity="0.3"
              >
                <animate
                  attributeName="r"
                  values="12;18;12"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.3;0;0.3"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass-effect px-4 py-3 rounded-xl">
        <h4 className="font-semibold text-sm mb-2">Легенда</h4>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span>Официальный партнёр</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {partners.length} партнёров по всей России
        </p>
      </div>
      
      {/* Tooltip */}
      {tooltip && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed glass-effect px-4 py-2 rounded-lg shadow-lg z-50 pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y - 60,
            transform: 'translateX(-50%)',
          }}
        >
          <p className="font-semibold text-sm">{tooltip.partner.name}</p>
          <p className="text-xs text-gray-600">{tooltip.partner.city}</p>
        </motion.div>
      )}
    </div>
  );
};
