import { ArrowLeft } from 'lucide-react';

export function BackButton({
  onClick,
  label = 'Voltar',
  variant = 'default',
}: {
  onClick: () => void;
  label?: string;
  variant?: 'default' | 'light';
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 min-h-[40px] max-w-full px-3 py-1.5 rounded-xl text-sm font-medium text-left leading-tight transition-colors cursor-pointer ${
        variant === 'light'
          ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
          : 'surface-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-amber-500/40'
      }`}
    >
      <ArrowLeft className="w-4 h-4 shrink-0" />
      <span className="break-words">{label}</span>
    </button>
  );
}
