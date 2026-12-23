import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  DAILY_TIPS,
  getDailyMissionForDay,
  getDailyTipForDate,
  getLevelFromXp,
  getQuoteForDate,
  getTodayKey,
  HERO_IMAGE_PATH,
  PHASES,
} from '../data/journeyData';
import type { ActiveMissionTarget } from '../components/MissionActionModal';
import { AvatarDisplay } from '../components/AvatarDisplay';
import type { MissionLog, NavTab, UserProfile } from '../types/app';

export function HomeView({
  profile,
  missionLogs,
  onNavigate,
  onOpenSOS,
  onOpenMissionAction,
}: {
  profile: UserProfile;
  missionLogs: MissionLog[];
  onNavigate: (tab: NavTab) => void;
  onOpenSOS: () => void;
  onOpenMissionAction: (target: ActiveMissionTarget) => void;
}) {
  const [heroError, setHeroError] = useState(false);
  const [tipOffset, setTipOffset] = useState(0);

  const todayKey = getTodayKey();
  const levelInfo = getLevelFromXp(profile.xp);
  const dailyMission = getDailyMissionForDay(profile.currentDayNumber);
  const dailyMissionId = `daily_d${dailyMission.day}`;
  const isDailyCompleted = missionLogs.some(
    (log) => log.dateKey === todayKey && log.missionId === dailyMissionId && log.status === 'completed'
  );

  const baseTip = getDailyTipForDate(todayKey);
  const tipIndex = (DAILY_TIPS.findIndex((t) => t.id === baseTip.id) + tipOffset) % DAILY_TIPS.length;
  const activeTip = DAILY_TIPS[tipIndex];
  const dailyQuote = getQuoteForDate(todayKey);

  const activePhase = PHASES.find((p) => p.id === profile.unlockedPhase) ?? PHASES[0];

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner with Avatar, Level, Quote, Primary CTA */}
      <section className="relative rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-midnight-950 text-white">
        {!heroError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="Horizonte ao amanhecer"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F22] via-[#1C1638] to-[#2B2240]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B18]/92 via-[#090F22]/78 to-[#0B1228]/52" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-4">
              <AvatarDisplay
                preset={profile.avatarPreset}
                photoURL={profile.photoURL}
                name={profile.displayName}
                size="md"
              />
              <div className="min-w-0">
                <p className="text-xs text-amber-300/90 font-medium">
                  Dia {profile.currentDayNumber} de 90 · {activePhase.numberLabel}: {activePhase.title}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white break-words">
                  Olá, {profile.displayName.split(' ')[0]}
                </h1>
              </div>
            </div>

            <p className="font-display text-lg sm:text-xl text-slate-100/95 leading-relaxed max-w-2xl">
              “{dailyQuote}”
            </p>

            <div className="max-w-xl">
              <div className="flex items-baseline justify-between gap-2 text-xs mb-2">
                <span className="font-semibold text-amber-200">
                  Nível {levelInfo.current.level}: {levelInfo.current.name}
                </span>
                <span className="font-mono text-slate-300 tabular-nums">
                  {profile.xp} XP
                  {levelInfo.next ? ` / ${levelInfo.next.minXp} XP` : ' · Nível máximo'}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: levelInfo.progressPercent / 100 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full gold-shimmer rounded-full"
                />
              </div>
              <p className="text-xs text-slate-300/90 mt-2">
                {levelInfo.next
                  ? `Faltam ${levelInfo.xpForNext} pontos para alcançar o nível ${levelInfo.next.name}.`
                  : levelInfo.current.encouragement}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              onClick={() => onNavigate('missoes')}
              className="w-full min-h-[50px] px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Iniciar missões diárias</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4-column KPI strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-[var(--text-muted)] text-xs mb-2">
            <span>Sequência ativa</span>
            <Flame className="w-4 h-4 text-[var(--accent-gold)]" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums">
            {profile.noContactStreak}{' '}
            <span className="font-sans text-sm font-normal text-[var(--text-secondary)]">
              {profile.noContactStreak === 1 ? 'dia' : 'dias'}
            </span>
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1 tabular-nums">
            Recorde: {profile.bestStreak} {profile.bestStreak === 1 ? 'dia' : 'dias'}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-[var(--text-muted)] text-xs mb-2">
            <span>Missões concluídas</span>
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-indigo)]" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums">
            {profile.completedMissionsCount}
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1 tabular-nums">
            Sequência diária: {profile.missionStreak}d
          </p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-[var(--text-muted)] text-xs mb-2">
            <span>Fases desbloqueadas</span>
            <Target className="w-4 h-4 text-[var(--accent-gold)]" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums">
            {profile.unlockedPhase}{' '}
            <span className="font-sans text-sm font-normal text-[var(--text-secondary)]">
              de 7
            </span>
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1 break-words">
            {activePhase.title}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-[var(--text-muted)] text-xs mb-2">
            <span>Evolução emocional</span>
            <Sparkles className="w-4 h-4 text-[var(--accent-indigo)]" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums">
            {profile.xp}
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Nível {levelInfo.current.level} · {levelInfo.current.name}
          </p>
        </div>
      </section>

      {/* Emergency SOS Callout */}
      <section>
        <button
          onClick={onOpenSOS}
          className="w-full min-h-[68px] px-4 sm:px-6 py-4 rounded-2xl bg-gradient-to-r from-[#281534] via-[#1C1638] to-[#111A36] border border-amber-400/40 hover:border-amber-300/70 text-left flex items-center justify-between gap-3 sm:gap-4 transition-all active:scale-[0.995] cursor-pointer shadow-sm"
        >
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-semibold text-white leading-snug break-words">
                ESTOU COM VONTADE DE PROCURAR ESSA PESSOA
              </p>
              <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                Abrir apoio imediato · respiração de 2 min e temporizador de 30 min
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-amber-300 shrink-0" />
        </button>
      </section>

      {/* 2-column balanced content: Missão do Dia + Conselho do Dia */}
      <section className="grid lg:grid-cols-2 gap-5 items-stretch">
        {/* Missão do Dia */}
        <div className="surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
              <span className="font-semibold text-[var(--accent-gold)]">Missão do dia</span>
              <span aria-hidden="true">·</span>
              <span>Dia {dailyMission.day}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">+{dailyMission.xp} pts</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug mb-3">
              {dailyMission.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              {dailyMission.description}
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            {isDailyCompleted ? (
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Missão concluída hoje
              </div>
            ) : (
              <button
                onClick={() =>
                  onOpenMissionAction({
                    id: dailyMissionId,
                    phaseId: dailyMission.phaseId,
                    title: dailyMission.title,
                    description: dailyMission.description,
                    xp: dailyMission.xp,
                    isNoContactCore: dailyMission.isNoContactCore,
                    mode: 'complete',
                  })
                }
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                Concluí esta missão
              </button>
            )}

            <button
              onClick={() => onNavigate('missoes')}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
            >
              Ver todas as fases
            </button>
          </div>
        </div>

        {/* Conselho do Dia */}
        <div className="surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-indigo)]" />
              <span className="font-semibold text-[var(--accent-indigo)]">Conselho do dia</span>
              <span aria-hidden="true">·</span>
              <span>{activeTip.topic}</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug mb-3">
              {activeTip.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              {activeTip.body}
            </p>
            <p className="text-xs text-[var(--text-primary)] surface-subtle rounded-xl p-3.5 leading-relaxed">
              <strong className="font-semibold">Prática para hoje:</strong> {activeTip.practice}
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
            <span className="text-xs text-[var(--text-muted)] tabular-nums">
              Dica {tipIndex + 1} de {DAILY_TIPS.length}
            </span>
            <button
              onClick={() => setTipOffset((prev) => prev + 1)}
              className="min-h-[40px] px-4 py-2 rounded-xl surface-subtle text-xs font-medium text-[var(--text-primary)] hover:opacity-85 transition-opacity cursor-pointer"
            >
              Próximo conselho
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
