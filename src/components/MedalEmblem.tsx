import { useState } from 'react';
import { Award } from 'lucide-react';
import type { MedalDefinition } from '../types/app';

function SvgMedalArtwork({ variant, unlocked }: { variant: 'days3' | 'days15' | 'days60'; unlocked: boolean }) {
  const stroke = unlocked ? '#E5C169' : '#64748B';
  const strokeSoft = unlocked ? '#A9882F' : '#475569';
  const accent = unlocked ? '#7255B0' : '#334155';

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full bg-[#090F22]" aria-hidden="true">
      <defs>
        <radialGradient id={`g-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={unlocked ? '#2A224B' : '#131A2E'} />
          <stop offset="100%" stopColor="#080C1B" />
        </radialGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#g-${variant})`} />
      <circle cx="60" cy="60" r="44" fill="none" stroke={stroke} strokeWidth="2.5" />
      <circle cx="60" cy="60" r="38" fill="none" stroke={strokeSoft} strokeWidth="1" opacity="0.6" />

      {variant === 'days3' && (
        <g>
          <path d="M60 88V44" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M60 66C44 66 36 56 36 44C49 44 58 52 60 66Z"
            fill={accent}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M60 58C76 58 84 48 84 36C71 36 62 44 60 58Z"
            fill={accent}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="34" r="4.5" fill={stroke} />
        </g>
      )}

      {variant === 'days15' && (
        <g>
          <polygon
            points="60,26 88,44 88,76 60,94 32,76 32,44"
            fill={accent}
            fillOpacity="0.45"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon
            points="60,38 76,50 76,70 60,82 44,70 44,50"
            fill="none"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <circle cx="60" cy="60" r="6" fill={stroke} />
        </g>
      )}

      {variant === 'days60' && (
        <g>
          <circle cx="60" cy="60" r="24" fill="none" stroke={stroke} strokeWidth="2.2" />
          <ellipse cx="60" cy="60" rx="28" ry="12" transform="rotate(-30 60 60)" fill="none" stroke={accent} strokeWidth="2.5" />
          <ellipse cx="60" cy="60" rx="28" ry="12" transform="rotate(30 60 60)" fill="none" stroke={stroke} strokeWidth="1.8" />
          <path d="M60 30L64 56L90 60L64 64L60 90L56 64L30 60L56 56Z" fill={stroke} fillOpacity="0.88" />
        </g>
      )}
    </svg>
  );
}

export function MedalEmblem({
  medal,
  unlocked,
  size = 'md',
}: {
  medal: MedalDefinition;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-28 h-28' : 'w-20 h-20';

  return (
    <div
      className={`${dims} rounded-full overflow-hidden shrink-0 relative border ${
        unlocked
          ? 'border-amber-400/50 shadow-[0_0_24px_rgba(212,175,55,0.22)]'
          : 'border-slate-500/25 grayscale opacity-55'
      }`}
    >
      {medal.imagePath && !imgError ? (
        <img
          src={medal.imagePath}
          alt={medal.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : medal.svgVariant ? (
        <SvgMedalArtwork variant={medal.svgVariant} unlocked={unlocked} />
      ) : (
        <div className="w-full h-full bg-[#090F22] flex items-center justify-center">
          <Award className={`w-1/2 h-1/2 ${unlocked ? 'text-amber-300' : 'text-slate-500'}`} />
        </div>
      )}
    </div>
  );
}
