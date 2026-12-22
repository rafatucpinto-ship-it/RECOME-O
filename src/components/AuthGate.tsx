import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, ShieldCheck, Sunrise } from 'lucide-react';
import { CORE_CONCEPT_QUOTE, HERO_IMAGE_PATH } from '../data/journeyData';
import { PWAInstallButton } from './PWAControls';

export function AuthGate({
  onSignIn,
  isSigningIn,
  authError,
}: {
  onSignIn: () => Promise<void>;
  isSigningIn: boolean;
  authError: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <div className="flex-1 grid lg:grid-cols-12 items-stretch">
        {/* Left editorial atmospheric artwork */}
        <div className="relative lg:col-span-7 min-h-[38vh] lg:min-h-dvh overflow-hidden bg-midnight-950 flex items-end">
          {!imgError ? (
            <img
              src={HERO_IMAGE_PATH}
              alt="Horizonte ao amanhecer sobre águas calmas"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#080C1C] via-[#1C1638] to-[#2E2542]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/92 via-[#060913]/45 to-[#060913]/25" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2.5 text-amber-300/90 text-xs font-medium tracking-widest mb-5">
                <Sunrise className="w-4 h-4" />
                <span>Sua jornada de liberdade emocional</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08] mb-5">
                RECOMEÇO
              </h1>
              <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                “{CORE_CONCEPT_QUOTE}”
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right sign-in panel */}
        <div className="lg:col-span-5 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14 bg-[var(--bg-surface)] border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)]">
          <div className="max-w-md w-full mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-3">
              Um espaço seguro para voltar a ser inteiro
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">
              Avance por 7 fases, cumpra missões diárias durante 90 dias, registre seu diário emocional e tenha apoio imediato nos momentos de saudade intensa.
            </p>

            <div className="space-y-4 mb-9 border-y border-[var(--border-hairline)] py-6 text-sm">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-[var(--accent-gold)] pt-0.5 tabular-nums">01</span>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)] font-semibold">Evolução sem culpa.</strong> Uma recaída não apaga suas conquistas nem suas fases desbloqueadas.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-[var(--accent-gold)] pt-0.5 tabular-nums">02</span>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)] font-semibold">Apoio nos impulsos.</strong> Botão de emergência com respiração de 2 minutos e temporizador de 30 minutos.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-[var(--accent-gold)] pt-0.5 tabular-nums">03</span>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)] font-semibold">Progresso sincronizado.</strong> Seus registros ficam salvos na sua conta privada e protegidos.
                </p>
              </div>
            </div>

            {authError && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-sm">
                {authError}
              </div>
            )}

            <button
              onClick={() => void onSignIn()}
              disabled={isSigningIn}
              className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.99] disabled:opacity-60 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <span>{isSigningIn ? 'Entrando...' : 'Entrar com Google'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-4">
              <PWAInstallButton />
            </div>

            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                Dados privados
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Acesso seguro
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
