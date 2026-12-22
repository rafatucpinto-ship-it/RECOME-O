import { useState } from 'react';
import { Compass, Feather, Flower2, Moon, Sunrise, Sparkles } from 'lucide-react';
import { AVATAR_PRESETS } from '../data/journeyData';
import type { AvatarPreset } from '../types/app';

export function AvatarDisplay({
  preset,
  photoURL,
  name,
  size = 'md',
}: {
  preset: AvatarPreset;
  photoURL?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgError, setImgError] = useState(false);

  const sizeClass =
    size === 'sm' ? 'w-10 h-10 text-sm' : size === 'lg' ? 'w-20 h-20 text-2xl' : 'w-14 h-14 text-lg';
  const iconClass =
    size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  if (preset === 'photo' && photoURL && !imgError) {
    return (
      <div className={`${sizeClass} rounded-full overflow-hidden border border-amber-400/40 shrink-0`}>
        <img
          src={photoURL}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const presetMeta = AVATAR_PRESETS.find((p) => p.id === preset) ?? AVATAR_PRESETS[0];

  const Icon =
    preset === 'horizon'
      ? Sunrise
      : preset === 'lotus'
      ? Flower2
      : preset === 'moon'
      ? Moon
      : preset === 'compass'
      ? Compass
      : preset === 'phoenix'
      ? Feather
      : Sparkles;

  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br ${presetMeta.gradient} border border-amber-300/40 flex items-center justify-center text-amber-50 shrink-0`}
      aria-label={name}
    >
      <Icon className={iconClass} />
    </div>
  );
}
