import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  Heart,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shield,
  Wind,
  X,
} from 'lucide-react';
import { BackButton } from './BackButton';
import {
  EMERGENCY_ACTIVITIES,
  SOS_IMAGE_PATH,
  STRENGTH_QUOTES,
} from '../data/journeyData';
import type { MoveOnReason, ReasonCategory } from '../types/app';

const TIMER_DURATION_SECONDS = 30 * 60;
const BREATH_DURATION_SECONDS = 2 * 60;
const STORAGE_KEY_TIMER_END = 'recomeco_sos_timer_end';

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function EmergencySOSModal({
  open,
  onClose,
  reasons,
  onAddReason,
  onGoToJournal,
}: {
  open: boolean;
  onClose: () => void;
  reasons: MoveOnReason[];
  onAddReason: (text: string, category: ReasonCategory) => Promise<void>;
  onGoToJournal: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // 30-minute wait timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TIMER_DURATION_SECONDS);

  // 2-minute breathing exercise
  const [breathRunning, setBreathRunning] = useState(false);
  const [breathLeft, setBreathLeft] = useState(BREATH_DURATION_SECONDS);

  // Quick reason input
  const [newReason, setNewReason] = useState('');
  const [savingReason, setSavingReason] = useState(false);

  // Restore timer if user reopened modal
  useEffect(() => {
    if (!open) return;
    const savedEnd = localStorage.getItem(STORAGE_KEY_TIMER_END);
    if (savedEnd) {
      const remaining = Math.round((Number(savedEnd) - Date.now()) / 1000);
      if (remaining > 0) {
        setSecondsLeft(remaining);
        setTimerRunning(true);
      } else {
        localStorage.removeItem(STORAGE_KEY_TIMER_END);
      }
    }
  }, [open]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          localStorage.removeItem(STORAGE_KEY_TIMER_END);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (!breathRunning) return;
    const id = window.setInterval(() => {
      setBreathLeft((prev) => {
        if (prev <= 1) {
          setBreathRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathRunning]);

  const startTimer = () => {
    const end = Date.now() + secondsLeft * 1000;
    localStorage.setItem(STORAGE_KEY_TIMER_END, String(end));
    setTimerRunning(true);
  };

  const pauseTimer = () => {
    setTimerRunning(false);
    localStorage.removeItem(STORAGE_KEY_TIMER_END);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    localStorage.removeItem(STORAGE_KEY_TIMER_END);
    setSecondsLeft(TIMER_DURATION_SECONDS);
  };

  // Breathing cycle: 4s inspire, 4s hold, 6s exhale (14s total)
  const breathElapsed = BREATH_DURATION_SECONDS - breathLeft;
  const cyclePos = breathElapsed % 14;
  const breathPhase = !breathRunning
    ? 'Pronto para começar'
    : cyclePos < 4
    ? 'Inspire devagar...'
    : cyclePos < 8
    ? 'Segure o ar...'
    : 'Solte suavemente...';
  const breathScale = !breathRunning ? 1 : cyclePos < 4 ? 1.28 : cyclePos < 8 ? 1.28 : 0.88;

  const handleSaveReason = async () => {
    if (newReason.trim().length < 2 || savingReason) return;
    setSavingReason(true);
    try {
      await onAddReason(newReason.trim(), 'paz');
      setNewReason('');
    } finally {
      setSavingReason(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#050812]/92 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Apoio de emergência emocional"
        >
          <div className="min-h-dvh max-w-4xl mx-auto px-3.5 py-5 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-6">
              <BackButton onClick={onClose} label="Voltar" variant="light" />
              <div className="hidden sm:flex items-center gap-2 text-amber-300">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-semibold">Refúgio de apoio imediato</span>
              </div>
              <button
                onClick={onClose}
                aria-label="Fechar tela de apoio"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Banner sanctuary */}
            <div className="relative rounded-3xl overflow-hidden mb-6 min-h-[200px] flex items-end border border-white/10">
              {!imgError ? (
                <img
                  src={SOS_IMAGE_PATH}
                  alt="Pavilhão sereno ao anoitecer refletido na água"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B1228] via-[#1C1838] to-[#0A0F1F]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050812]/92 via-[#050812]/55 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8">
                <h2 className="font-display text-2xl sm:text-3xl text-white font-semibold mb-2">
                  Pare por um instante. Você não está sozinho.
                </h2>
                <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                  “Você está sentindo saudade, e tudo bem. Mas não precisa transformar toda saudade em uma atitude. Espere, respire e cuide de você.”
                </p>
              </div>
            </div>

            {/* Timers grid */}
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {/* 2-minute breathing */}
              <div className="rounded-3xl bg-[#0D1326] border border-white/10 p-6 flex flex-col items-center text-center">
                <div className="flex items-center gap-2 text-indigo-300 text-xs font-medium mb-4">
                  <Wind className="w-4 h-4" />
                  <span>Respiração guiada de 2 minutos</span>
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center my-2">
                  <motion.div
                    animate={{ scale: breathScale }}
                    transition={{ duration: breathRunning ? 3.8 : 0.4, ease: 'easeInOut' }}
                    className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500/35 to-amber-400/25 border border-indigo-300/40 flex items-center justify-center"
                  >
                    <span className="font-mono text-xl font-semibold text-white tabular-nums">
                      {formatClock(breathLeft)}
                    </span>
                  </motion.div>
                </div>

                <p className="text-sm font-medium text-indigo-200 mb-5 min-h-[20px]">
                  {breathPhase}
                </p>

                <div className="flex items-center gap-3 w-full">
                  <button
                    onClick={() => {
                      if (breathLeft === 0) setBreathLeft(BREATH_DURATION_SECONDS);
                      setBreathRunning((v) => !v);
                    }}
                    className="flex-1 min-h-[44px] rounded-xl bg-indigo-500/90 hover:bg-indigo-400 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {breathRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {breathRunning ? 'Pausar' : breathLeft === 0 ? 'Repetir' : 'Respirar agora'}
                  </button>
                  <button
                    onClick={() => {
                      setBreathRunning(false);
                      setBreathLeft(BREATH_DURATION_SECONDS);
                    }}
                    aria-label="Reiniciar respiração"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 30-minute wait timer */}
              <div className="rounded-3xl bg-[#0D1326] border border-amber-400/25 p-6 flex flex-col items-center text-center">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-medium mb-4">
                  <Clock className="w-4 h-4" />
                  <span>Temporizador de espera de 30 minutos</span>
                </div>

                <div className="w-40 h-40 flex flex-col items-center justify-center my-2 rounded-full border border-amber-400/35 bg-amber-500/5">
                  <span className="font-mono text-3xl font-semibold text-amber-200 tabular-nums">
                    {formatClock(secondsLeft)}
                  </span>
                  <span className="text-xs text-slate-400 mt-1">
                    {secondsLeft === 0 ? 'Você venceu o impulso' : 'Espere antes de agir'}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mb-5 max-w-xs leading-relaxed">
                  Se após 30 minutos ainda parecer necessário, você reavalia com a mente calma.
                </p>

                <div className="flex items-center gap-3 w-full">
                  <button
                    onClick={timerRunning ? pauseTimer : startTimer}
                    className="flex-1 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {timerRunning ? 'Pausar espera' : 'Iniciar 30 minutos'}
                  </button>
                  <button
                    onClick={resetTimer}
                    aria-label="Reiniciar temporizador"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Reasons to move on */}
            <div className="rounded-3xl bg-[#0D1326] border border-white/10 p-4 sm:p-6 mb-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-xl text-white font-semibold">
                    Seus motivos para seguir em frente
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Releia a verdade que a saudade tenta esconder.
                  </p>
                </div>
              </div>

              {reasons.length > 0 ? (
                <ul className="space-y-2.5 mb-5">
                  {reasons.map((r) => (
                    <li
                      key={r.id}
                      className="py-3 px-4 rounded-2xl bg-white/5 border border-white/8 text-sm text-slate-100 leading-relaxed break-words"
                    >
                      {r.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-400 italic mb-5 py-3">
                  Você ainda não registrou motivos. Escreva agora o primeiro motivo pelo qual merece paz.
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  maxLength={300}
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  placeholder="Adicionar um motivo sincero para continuar..."
                  className="flex-1 min-w-0 w-full min-h-[44px] px-4 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-amber-400/60"
                />
                <button
                  onClick={() => void handleSaveReason()}
                  disabled={savingReason || newReason.trim().length < 2}
                  className="min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Salvar
                </button>
              </div>
            </div>

            {/* Alternative activities */}
            <div className="rounded-3xl bg-[#0D1326] border border-white/10 p-6 mb-6">
              <h3 className="font-display text-xl text-white font-semibold mb-4">
                Atividades para ocupar a mente agora
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EMERGENCY_ACTIVITIES.map((act) => (
                  <div
                    key={act.title}
                    className="p-4 rounded-2xl bg-white/5 border border-white/8"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm font-semibold text-white">{act.title}</span>
                    </div>
                    <span className="text-xs text-amber-300 font-mono tabular-nums">{act.duration}</span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-2">{act.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strength quote + exit actions */}
            <div className="rounded-3xl bg-gradient-to-br from-[#1C1533] to-[#10182E] border border-amber-400/20 p-6 text-center">
              <Heart className="w-5 h-5 text-amber-300 mx-auto mb-3" />
              <p className="font-display text-lg sm:text-xl text-amber-100 leading-relaxed max-w-2xl mx-auto mb-5">
                “{STRENGTH_QUOTES[quoteIdx]}”
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setQuoteIdx((i) => (i + 1) % STRENGTH_QUOTES.length)}
                  className="min-h-[44px] px-5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium cursor-pointer"
                >
                  Ler outra frase
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onGoToJournal();
                  }}
                  className="min-h-[44px] px-5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium cursor-pointer"
                >
                  Desabafar no diário
                </button>
                <button
                  onClick={onClose}
                  className="min-h-[44px] px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold cursor-pointer"
                >
                  Estou mais calmo agora
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
