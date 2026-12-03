import React, { useState } from 'react';
import { ProductItem, SchematicType } from '../data/products';

interface ProductSchematicProps {
  type: SchematicType;
  label: string;
}

export const ProductSchematic: React.FC<ProductSchematicProps> = ({ type, label }) => {
  return (
    <div
      className="relative w-full h-full bg-[#F4F6F9] flex flex-col items-center justify-center p-6 select-none overflow-hidden"
      role="img"
      aria-label={`${label} engineering schematic view`}
    >
      {/* Subtle architectural engineering grid */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <svg
        viewBox="0 0 320 220"
        className="relative z-10 w-full max-w-[260px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {type === 'shuttering-plate' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            <rect x="48" y="34" width="224" height="148" fill="#FFFFFF" />
            <rect x="56" y="42" width="208" height="132" stroke="#475569" strokeWidth="1.5" />
            <line x1="160" y1="42" x2="160" y2="174" stroke="#64748B" strokeWidth="1.5" />
            <line x1="56" y1="108" x2="264" y2="108" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="64" cy="50" r="2.5" fill="#0B1F3A" />
            <circle cx="256" cy="50" r="2.5" fill="#0B1F3A" />
            <circle cx="64" cy="166" r="2.5" fill="#0B1F3A" />
            <circle cx="256" cy="166" r="2.5" fill="#0B1F3A" />
            <path d="M48 196 H272" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}

        {type === 'prop-jack' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Top flat plate */}
            <rect x="122" y="24" width="76" height="7" fill="#FFFFFF" />
            {/* Inner tube */}
            <rect x="150" y="31" width="20" height="78" fill="#E2E8F0" />
            <circle cx="160" cy="48" r="2" fill="#0B1F3A" />
            <circle cx="160" cy="64" r="2" fill="#0B1F3A" />
            <circle cx="160" cy="80" r="2" fill="#0B1F3A" />
            {/* Collar nut & handle */}
            <rect x="138" y="102" width="44" height="16" fill="#0B1F3A" />
            <path d="M182 110 H202 V126" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round" />
            {/* Locking pin */}
            <line x1="136" y1="96" x2="184" y2="96" stroke="#334155" strokeWidth="2" />
            {/* Outer sleeve */}
            <rect x="145" y="118" width="30" height="72" fill="#FFFFFF" />
            {/* Base plate */}
            <rect x="122" y="190" width="76" height="8" fill="#FFFFFF" />
          </g>
        )}

        {type === 'cuplock' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Vertical Standard */}
            <rect x="92" y="24" width="18" height="172" fill="#FFFFFF" />
            {/* Top & bottom cup assemblies */}
            <path d="M84 72 H118 L113 84 H89 Z" fill="#0B1F3A" />
            <path d="M84 96 H118 L113 86 H89 Z" fill="#CBD5E1" />
            <path d="M84 146 H118 L113 158 H89 Z" fill="#0B1F3A" />
            <path d="M84 170 H118 L113 160 H89 Z" fill="#CBD5E1" />
            {/* Horizontal Ledgers */}
            <rect x="115" y="79" width="150" height="14" fill="#FFFFFF" />
            <rect x="115" y="153" width="150" height="14" fill="#FFFFFF" />
            <rect x="115" y="76" width="14" height="20" fill="#334155" />
            <rect x="115" y="150" width="14" height="20" fill="#334155" />
          </g>
        )}

        {type === 'standard' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            <rect x="150" y="20" width="20" height="178" fill="#FFFFFF" />
            {/* Spigot top */}
            <rect x="153" y="10" width="14" height="10" fill="#CBD5E1" />
            {/* Cup intervals */}
            {[50, 95, 140, 180].map((y) => (
              <g key={y}>
                <path d={`M140 ${y} H180 L175 ${y + 10} H145 Z`} fill="#0B1F3A" />
                <path d={`M140 ${y + 20} H180 L175 ${y + 11} H145 Z`} fill="#CBD5E1" />
              </g>
            ))}
          </g>
        )}

        {type === 'ledger' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Horizontal tube */}
            <rect x="52" y="100" width="216" height="18" fill="#FFFFFF" />
            {/* Forged end blades */}
            <path d="M32 95 H52 V123 H32 L26 116 V102 Z" fill="#0B1F3A" />
            <path d="M268 95 H288 L294 102 V116 L288 123 H268 Z" fill="#0B1F3A" />
            {/* Dimension marker */}
            <line x1="32" y1="148" x2="288" y2="148" stroke="#64748B" strokeWidth="1.25" strokeDasharray="4 3" />
            <line x1="32" y1="140" x2="32" y2="156" stroke="#64748B" strokeWidth="1.25" />
            <line x1="288" y1="140" x2="288" y2="156" stroke="#64748B" strokeWidth="1.25" />
          </g>
        )}

        {type === 'u-jack' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* U-head saddle */}
            <path d="M114 34 V82 H206 V34 H194 V70 H126 V34 Z" fill="#FFFFFF" />
            {/* Threaded stem */}
            <rect x="148" y="82" width="24" height="114" fill="#E2E8F0" />
            {[94, 102, 110, 118, 126, 134, 142, 150, 158, 166, 174, 182].map((y) => (
              <line key={y} x1="148" y1={y} x2="172" y2={y} stroke="#475569" strokeWidth="1.2" />
            ))}
            {/* Wing collar nut */}
            <rect x="132" y="128" width="56" height="16" fill="#0B1F3A" />
            <circle cx="126" cy="136" r="6" fill="#FFFFFF" />
            <circle cx="194" cy="136" r="6" fill="#FFFFFF" />
          </g>
        )}

        {type === 'base-jack' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Threaded stem */}
            <rect x="148" y="34" width="24" height="148" fill="#E2E8F0" />
            {[46, 54, 62, 70, 78, 86, 94, 102, 110, 118, 126, 134, 142, 150, 158, 166].map((y) => (
              <line key={y} x1="148" y1={y} x2="172" y2={y} stroke="#475569" strokeWidth="1.2" />
            ))}
            {/* Wing collar nut */}
            <rect x="132" y="116" width="56" height="16" fill="#0B1F3A" />
            <circle cx="126" cy="124" r="6" fill="#FFFFFF" />
            <circle cx="194" cy="124" r="6" fill="#FFFFFF" />
            {/* Flat Base Plate */}
            <rect x="98" y="182" width="124" height="12" fill="#FFFFFF" />
            <circle cx="112" cy="188" r="2.5" fill="#0B1F3A" />
            <circle cx="208" cy="188" r="2.5" fill="#0B1F3A" />
          </g>
        )}

        {type === 'ms-channel' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Isometric C-Channel */}
            <path d="M46 140 L108 60 H264 L202 140 Z" fill="#FFFFFF" />
            <path d="M46 140 V168 H74 V152 H184 V168 H202 V140" fill="#CBD5E1" />
            <path d="M202 140 L264 60 V88 L202 168 Z" fill="#94A3B8" />
            <line x1="108" y1="60" x2="108" y2="80" stroke="#475569" strokeWidth="1.5" />
          </g>
        )}

        {type === 'ms-challi' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Perforated Walkway Plank */}
            <rect x="42" y="72" width="236" height="72" fill="#FFFFFF" />
            <rect x="42" y="144" width="236" height="14" fill="#CBD5E1" />
            {/* Anti-skid perforation rows */}
            {[64, 92, 120, 148, 176, 204, 232, 256].map((x) => (
              <g key={x}>
                <circle cx={x} cy="92" r="3" fill="#334155" stroke="none" />
                <circle cx={x} cy="108" r="3" fill="#334155" stroke="none" />
                <circle cx={x} cy="124" r="3" fill="#334155" stroke="none" />
              </g>
            ))}
          </g>
        )}

        {type === 'joint-pin' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Central Collar */}
            <rect x="148" y="64" width="24" height="92" fill="#0B1F3A" />
            {/* Upper & Lower Spigot Shafts */}
            <rect x="86" y="78" width="62" height="64" fill="#FFFFFF" />
            <rect x="172" y="78" width="62" height="64" fill="#FFFFFF" />
            {/* Locking Pin Holes */}
            <circle cx="114" cy="110" r="6" fill="#CBD5E1" />
            <circle cx="206" cy="110" r="6" fill="#CBD5E1" />
          </g>
        )}

        {type === 'accessories' && (
          <g stroke="#0B1F3A" strokeWidth="2">
            {/* Swivel Coupler outline */}
            <circle cx="102" cy="94" r="28" fill="#FFFFFF" />
            <circle cx="102" cy="94" r="14" fill="#E2E8F0" />
            <circle cx="102" cy="142" r="24" fill="#FFFFFF" />
            <circle cx="102" cy="142" r="11" fill="#E2E8F0" />
            {/* Tie Rod & Wing Nut */}
            <rect x="172" y="106" width="106" height="10" fill="#CBD5E1" />
            <path d="M210 86 L222 98 V124 L210 136 L198 124 V98 Z" fill="#0B1F3A" />
            <rect x="242" y="96" width="12" height="30" fill="#FFFFFF" />
          </g>
        )}
      </svg>

      <div className="relative z-10 mt-2 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-500">
        <span>Engineering Elevation</span>
        <span aria-hidden="true">·</span>
        <span>Specs on Enquiry</span>
      </div>
    </div>
  );
};

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
  forceSchematic?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = 'w-full aspect-[4/3]',
  forceSchematic = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(product.imageUrl) && !imgError && !forceSchematic;

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {showImage ? (
        <img
          src={product.imageUrl!}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <ProductSchematic type={product.schematicType} label={product.name} />
      )}
    </div>
  );
};
