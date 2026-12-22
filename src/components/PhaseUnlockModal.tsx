import { AnimatePresence, motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { PHASES } from '../data/journeyData';

export function PhaseUnlockModal({
  phaseId,
  onClose,
}: {
  phaseId: number | null;
  onClose: () => void;
}) {
  const phase = phaseId ? PHASES.find((p) => p.id === phaseId) : null;

  return (
    <AnimatePresence>
      {phase && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#171E38] to-[#0B1021] border border-amber-400/40 p-8 text-center text-white shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 14 }}
              className="w-20 h-20 rounded-full mx-auto mb-5 bg-gradient-to-br from-amber-300/30 to-amber-600/20 border border-amber-300/60 flex items-center justify-center"
            >
              <Award className="w-10 h-10 text-amber-300" />
            </motion.div>
            <p className="text-xs font-medium text-amber-300 mb-2">
              Nova fase desbloqueada
            </p>
            <h2 className="font-display text-3xl font-semibold mb-3">
              {phase.numberLabel}: {phase.title}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-7">
              {phase.unlockMessage}
            </p>
            <button
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              Continuar minha evolução
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
