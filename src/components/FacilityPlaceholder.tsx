import React from 'react';
import { Factory, ImageIcon } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';

type FacilitySlotKey = keyof typeof mediaConfig.facilityPlaceholders;

interface FacilityPlaceholderProps {
  slot: FacilitySlotKey;
  aspectClass?: string;
}

/**
 * Displays actual Gurgaon facility photography once supplied in src/data/mediaConfig.ts.
 * Until supplied, renders a clear, honest replaceable architectural placeholder
 * so stock images are never misrepresented as Vista Scaffoldings' own facility.
 */
export const FacilityPlaceholder: React.FC<FacilityPlaceholderProps> = ({
  slot,
  aspectClass = 'aspect-[4/3]',
}) => {
  const item = mediaConfig.facilityPlaceholders[slot];

  if (item.url) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 border border-slate-200 ${aspectClass}`}>
        <img
          src={item.url}
          alt={item.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F6F9] border border-dashed border-slate-300 flex flex-col justify-between p-6 ${aspectClass}`}
      role="img"
      aria-label={item.alt}
    >
      {/* Blueprint grid background */}
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-500">
        <span>GURGAON, HARYANA</span>
        <ImageIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
      </div>

      <div className="relative z-10 my-auto py-4 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-white border border-slate-200 text-[#0B1F3A] mb-3">
          <Factory className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-[#0B1F3A]">{item.title}</h3>
        <p className="mt-1.5 text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
          {item.slotDescription}
        </p>
      </div>

      <div className="relative z-10 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>Photo Slot Pending Upload</span>
        <span>mediaConfig.ts</span>
      </div>
    </div>
  );
};
