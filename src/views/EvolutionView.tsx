import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, X } from 'lucide-react';
import { BackButton } from '../components/BackButton';
import { MedalEmblem } from '../components/MedalEmblem';
import {
  formatShortDateBR,
  getLevelFromXp,
  LEVELS,
  MEDALS,
} from '../data/journeyData';
import type { MedalDefinition, MissionLog, UserProfile } from '../types/app';

export function EvolutionView({
  profile,
  missionLogs,
  onBack,
  backLabel = 'Voltar',
}: {
  profile: UserProfile;
  missionLogs: MissionLog[];
  onBack: () => void;
  backLabel?: string;
}) {
  const [selectedMedal, setSelectedMedal] = useState<MedalDefinition | null>(null);
  const levelInfo = getLevelFromXp(profile.xp);
  const highestStreakForMedals = Math.max(profile.bestStreak, profile.noContactStreak);
  const unlockedMedalsCount = MEDALS.filter((m) => highestStreakForMedals >= m.daysRequired).length;

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3">
        <BackButton onClick={onBack} label={backLabel} />
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Minha evolução</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Acompanhe seus níveis, medalhas conquistadas e cada passo da sua superação.
          </p>
        </div>
      </div>

      {/* Level overview */}
      <section className="surface-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-gold)] mb-1">
              Status atual · Nível {levelInfo.current.level} de 6
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              {levelInfo.current.name}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-xl leading-relaxed">
              {levelInfo.current.description}
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="font-mono text-3xl font-semibold text-[var(--accent-gold)] tabular-nums">
              {profile.xp} XP
            </p>
            <p className="text-xs text-[var(--text-muted)] tabular-nums mt-0.5">
              {unlockedMedalsCount} de {MEDALS.length} medalhas desbloqueadas
            </p>
          </div>
        </div>

        <div className="h-3 rounded-full bg-slate-500/15 overflow-hidden mb-6">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: levelInfo.progressPercent / 100 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="h-full w-full gold-shimmer rounded-full"
          />
        </div>

        {/* All 6 levels */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {LEVELS.map((lvl) => {
            const reached = profile.xp >= lvl.minXp;
            const current = lvl.level === levelInfo.current.level;
            return (
              <div
                key={lvl.level}
                className={`rounded-2xl p-4 border ${
                  current
                    ? 'surface-subtle border-amber-500/60'
                    : reached
                    ? 'surface-subtle'
                    : 'border-[var(--border-hairline)] opacity-55'
                }`}
              >
                <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums mb-1">
                  Nível {lvl.level}
                </p>
                <p className="text-sm font-semibold leading-snug">{lvl.name}</p>
                <p className="font-mono text-[11px] text-[var(--accent-gold)] tabular-nums mt-1.5">
                  {lvl.minXp} XP
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Medals showcase */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl font-semibold">Conquistas e medalhas</h2>
          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            Melhor sequência: {highestStreakForMedals} {highestStreakForMedals === 1 ? 'dia' : 'dias'}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {MEDALS.map((medal) => {
            const unlocked = highestStreakForMedals >= medal.daysRequired;
            const progress = Math.min(100, Math.round((highestStreakForMedals / medal.daysRequired) * 100));
            return (
              <button
                key={medal.id}
                onClick={() => setSelectedMedal(medal)}
                className="surface-card rounded-3xl p-5 text-left flex flex-col items-center text-center hover:border-amber-500/45 transition-colors cursor-pointer"
              >
                <MedalEmblem medal={medal} unlocked={unlocked} size="md" />
                <p className="text-xs font-medium text-[var(--accent-gold)] mt-4">
                  {unlocked ? 'Conquistada' : `Meta: ${medal.daysRequired} ${medal.daysRequired === 1 ? 'dia' : 'dias'}`}
                </p>
                <h3 className="font-display text-lg font-semibold mt-1 leading-snug">
                  {medal.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{medal.subtitle}</p>
                <div className="w-full h-1.5 rounded-full bg-slate-500/15 mt-4 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${unlocked ? 'gold-shimmer' : 'bg-[var(--accent-indigo)]'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mission history */}
      <section className="surface-card rounded-3xl p-6 sm:p-7">
        <h2 className="font-display text-2xl font-semibold mb-4">Histórico recente</h2>
        {missionLogs.length === 0 ? (
          <p className="text-sm text-[var(--text-secondary)] py-6">
            Conclua sua primeira missão para acompanhar aqui toda a sua história de superação.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {missionLogs.slice(0, 15).map((log) => (
              <div key={log.id} className="py-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  {log.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <HeartHandshake className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="tabular-nums">{formatShortDateBR(log.dateKey)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{log.feeling}</span>
                      {log.status === 'completed' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[var(--accent-gold)] tabular-nums">
                            +{log.xpAwarded} pts
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm font-semibold mt-0.5">{log.title}</p>
                    {log.reflection && (
                      <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {log.reflection}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Medal detail modal */}
      {selectedMedal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedMedal(null)}
        >
          <div
            className="w-full max-w-sm surface-card rounded-3xl p-7 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMedal(null)}
              aria-label="Fechar"
              className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex justify-center mb-5 mt-2">
              <MedalEmblem
                medal={selectedMedal}
                unlocked={highestStreakForMedals >= selectedMedal.daysRequired}
                size="lg"
              />
            </div>
            <p className="text-xs font-semibold text-[var(--accent-gold)] mb-1">
              {highestStreakForMedals >= selectedMedal.daysRequired
                ? 'Medalha conquistada'
                : `Requer ${selectedMedal.daysRequired} ${selectedMedal.daysRequired === 1 ? 'dia' : 'dias'} sem contato`}
            </p>
            <h3 className="font-display text-2xl font-semibold mb-3">
              {selectedMedal.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
              {selectedMedal.message}
            </p>
            <button
              onClick={() => setSelectedMedal(null)}
              className="w-full min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Voltar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
