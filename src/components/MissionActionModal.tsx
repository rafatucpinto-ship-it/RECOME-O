import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, HeartHandshake, X } from 'lucide-react';
import { BackButton } from './BackButton';
import type { MissionFeeling } from '../types/app';

const FEELINGS: { id: MissionFeeling; label: string }[] = [
  { id: 'paz', label: 'Em paz' },
  { id: 'forte', label: 'Mais forte' },
  { id: 'aliviado', label: 'Aliviado' },
  { id: 'orgulhoso', label: 'Orgulhoso' },
  { id: 'saudade', label: 'Com saudade' },
  { id: 'ansioso', label: 'Ansioso' },
];

export interface ActiveMissionTarget {
  id: string;
  phaseId: number;
  title: string;
  description: string;
  xp: number;
  isNoContactCore?: boolean;
  mode: 'complete' | 'relapse';
}

export function MissionActionModal({
  target,
  onClose,
  onSubmit,
}: {
  target: ActiveMissionTarget | null;
  onClose: () => void;
  onSubmit: (feeling: MissionFeeling, reflection: string) => Promise<void>;
}) {
  const [feeling, setFeeling] = useState<MissionFeeling>('forte');
  const [reflection, setReflection] = useState('');
  const [saving, setSaving] = useState(false);

  const handleConfirm = async () => {
    if (!target || saving) return;
    setSaving(true);
    try {
      await onSubmit(feeling, reflection.trim());
      setReflection('');
      setFeeling('forte');
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-lg surface-card rounded-t-3xl sm:rounded-3xl p-6 pb-8 max-h-[90dvh] overflow-y-auto"
          >
            <div className="w-10 h-1 rounded-full bg-slate-500/30 mx-auto mb-4 sm:hidden" />
            <div className="flex items-center justify-between gap-2 mb-4">
              <BackButton onClick={onClose} label="Voltar" />
              <button
                onClick={onClose}
                aria-label="Fechar"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mb-4">
              <p className="text-xs font-medium text-[var(--accent-gold)] mb-1">
                {target.mode === 'complete'
                  ? `Conclusão · +${target.xp} pontos de evolução`
                  : 'Registro sem julgamento'}
              </p>
              <h3 className="font-display text-xl font-semibold leading-snug">
                {target.mode === 'complete'
                  ? target.title
                  : 'Vamos acolher o que aconteceu'}
              </h3>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
              {target.mode === 'complete'
                ? 'Registre como você se sentiu ao concluir este passo. Seu progresso fica guardado na sua jornada.'
                : 'Seus pontos, medalhas e fases desbloqueadas permanecem intactos. Apenas a sequência atual de dias sem contato é reiniciada para um novo começo consciente.'}
            </p>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                Como você está se sentindo agora?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {FEELINGS.map((f) => {
                  const selected = feeling === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFeeling(f.id)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-amber-500 text-slate-950 font-semibold'
                          : 'surface-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="mission-reflection"
                className="block text-xs font-semibold text-[var(--text-secondary)] mb-2"
              >
                {target.mode === 'complete'
                  ? 'Quer deixar uma reflexão sobre hoje?'
                  : 'O que disparou esse impulso? (Ajuda a reconhecer o gatilho)'}
              </label>
              <textarea
                id="mission-reflection"
                rows={4}
                maxLength={1000}
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder={
                  target.mode === 'complete'
                    ? 'Ex.: Foi difícil à tarde, mas escolhi respeitar o meu espaço...'
                    : 'Ex.: Senti solidão à noite e acabei abrindo o perfil...'
                }
                className="w-full p-3.5 rounded-xl surface-subtle text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-amber-500/60 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] px-5 rounded-xl surface-subtle text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleConfirm()}
                className={`flex-1 min-h-[48px] px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
                  target.mode === 'complete'
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {target.mode === 'complete' ? (
                  <>
                    <Check className="w-4 h-4" />
                    {saving ? 'Salvando...' : 'Confirmar conquista'}
                  </>
                ) : (
                  <>
                    <HeartHandshake className="w-4 h-4" />
                    {saving ? 'Registrando...' : 'Registrar e recomeçar'}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
