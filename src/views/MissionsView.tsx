import { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  getDailyMissionForDay,
  getTodayKey,
  NINETY_DAY_MISSIONS,
  PHASES,
} from '../data/journeyData';
import { BackButton } from '../components/BackButton';
import type { ActiveMissionTarget } from '../components/MissionActionModal';
import type {
  FarewellLetter,
  MissionLog,
  MoveOnReason,
  ReasonCategory,
  UserProfile,
} from '../types/app';

type MissionsSubTab = 'diaria' | 'fases' | 'plano90' | 'motivos' | 'carta';

const CATEGORY_LABELS: { id: ReasonCategory; label: string }[] = [
  { id: 'paz', label: 'Paz' },
  { id: 'dignidade', label: 'Dignidade' },
  { id: 'autoestima', label: 'Autoestima' },
  { id: 'futuro', label: 'Futuro' },
  { id: 'verdade', label: 'Verdade' },
];

export function MissionsView({
  profile,
  missionLogs,
  reasons,
  letters,
  onBack,
  backLabel = 'Voltar',
  onOpenMissionAction,
  onOpenSOS,
  onAddReason,
  onDeleteReason,
  onSaveLetter,
  onDeleteLetter,
}: {
  profile: UserProfile;
  missionLogs: MissionLog[];
  reasons: MoveOnReason[];
  letters: FarewellLetter[];
  onBack: () => void;
  backLabel?: string;
  onOpenMissionAction: (target: ActiveMissionTarget) => void;
  onOpenSOS: () => void;
  onAddReason: (text: string, category: ReasonCategory) => Promise<void>;
  onDeleteReason: (reasonId: string) => Promise<void>;
  onSaveLetter: (title: string, content: string) => Promise<void>;
  onDeleteLetter: (letterId: string) => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<MissionsSubTab>('diaria');
  const [subTabHistory, setSubTabHistory] = useState<MissionsSubTab[]>([]);
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(profile.unlockedPhase);
  const [roadmapPhaseFilter, setRoadmapPhaseFilter] = useState<number>(0);

  const changeSubTab = (next: MissionsSubTab) => {
    if (next === subTab) return;
    setSubTabHistory((prev) => [...prev.slice(-9), subTab]);
    setSubTab(next);
  };

  const handleBackClick = () => {
    if (subTabHistory.length > 0) {
      const prevTab = subTabHistory[subTabHistory.length - 1];
      setSubTabHistory((prev) => prev.slice(0, -1));
      setSubTab(prevTab);
      return;
    }
    if (subTab !== 'diaria') {
      setSubTab('diaria');
      return;
    }
    onBack();
  };

  const resolvedBackLabel = (() => {
    if (subTab === 'diaria' && subTabHistory.length === 0) return backLabel;
    const prevTab = subTabHistory[subTabHistory.length - 1] ?? 'diaria';
    const labels: Record<MissionsSubTab, string> = {
      diaria: 'Voltar para Missão do dia',
      fases: 'Voltar para 7 Fases',
      plano90: 'Voltar para 90 dias',
      motivos: 'Voltar para Meus motivos',
      carta: 'Voltar para Carta',
    };
    return labels[prevTab];
  })();

  // Reasons form
  const [reasonText, setReasonText] = useState('');
  const [reasonCat, setReasonCat] = useState<ReasonCategory>('paz');
  const [savingReason, setSavingReason] = useState(false);

  // Letter form
  const [letterTitle, setLetterTitle] = useState('Carta para encerrar este ciclo');
  const [letterContent, setLetterContent] = useState('');
  const [savingLetter, setSavingLetter] = useState(false);

  const todayKey = getTodayKey();
  const dailyMission = getDailyMissionForDay(profile.currentDayNumber);
  const dailyMissionId = `daily_d${dailyMission.day}`;
  const isDailyCompleted = missionLogs.some(
    (log) => log.dateKey === todayKey && log.missionId === dailyMissionId && log.status === 'completed'
  );

  const completedMissionIds = new Set(
    missionLogs.filter((l) => l.status === 'completed').map((l) => l.missionId)
  );

  const activePhase = PHASES.find((p) => p.id === selectedPhaseId) ?? PHASES[0];
  const isSelectedPhaseUnlocked = activePhase.id <= profile.unlockedPhase;

  const filteredRoadmap =
    roadmapPhaseFilter === 0
      ? NINETY_DAY_MISSIONS
      : NINETY_DAY_MISSIONS.filter((m) => m.phaseId === roadmapPhaseFilter);

  const handleAddReason = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reasonText.trim().length < 2 || savingReason) return;
    setSavingReason(true);
    try {
      await onAddReason(reasonText.trim(), reasonCat);
      setReasonText('');
    } finally {
      setSavingReason(false);
    }
  };

  const handleSaveLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (letterContent.trim().length < 5 || savingLetter) return;
    setSavingLetter(true);
    try {
      await onSaveLetter(letterTitle.trim() || 'Carta de despedida', letterContent.trim());
      setLetterContent('');
    } finally {
      setSavingLetter(false);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-3">
        <BackButton onClick={handleBackClick} label={resolvedBackLabel} />
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Missões e fases</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Cada pequeno limite respeitado constrói sua independência emocional.
          </p>
        </div>
      </div>

      {/* Interactive segmented controls — wraps cleanly on narrow mobile screens */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1.5 surface-subtle rounded-xl">
        {[
          { id: 'diaria' as const, label: 'Missão do dia' },
          { id: 'fases' as const, label: '7 Fases' },
          { id: 'plano90' as const, label: '90 dias' },
          { id: 'motivos' as const, label: 'Meus motivos' },
          { id: 'carta' as const, label: 'Carta' },
        ].map((item, idx) => (
          <button
            key={item.id}
            onClick={() => changeSubTab(item.id)}
            className={`px-3 py-2 text-xs font-semibold rounded-lg min-h-[40px] transition-colors cursor-pointer text-center ${
              idx === 4 ? 'col-span-2 sm:col-span-1' : ''
            } ${
              subTab === item.id
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB: Missão do Dia */}
      {subTab === 'diaria' && (
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-4">
                <span className="font-semibold text-[var(--accent-gold)]">Missão do dia</span>
                <span aria-hidden="true">·</span>
                <span>Dia {dailyMission.day} de 90</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">Dificuldade {dailyMission.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">+{dailyMission.xp} pontos</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug mb-4">
                {dailyMission.title}
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                Objetivo: {dailyMission.description}
              </p>
              <p className="text-xs text-[var(--text-muted)] mb-8">
                Prazo de conclusão: Hoje, até 23:59 · Recompensa: +{dailyMission.xp} pontos de evolução
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
              {isDailyCompleted ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Você venceu a missão de hoje
                </div>
              ) : (
                <>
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
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    CONCLUÍ ESTA MISSÃO
                  </button>
                  <button
                    onClick={() =>
                      onOpenMissionAction({
                        id: dailyMissionId,
                        phaseId: dailyMission.phaseId,
                        title: dailyMission.title,
                        description: dailyMission.description,
                        xp: dailyMission.xp,
                        isNoContactCore: dailyMission.isNoContactCore,
                        mode: 'relapse',
                      })
                    }
                    className="min-h-[48px] px-5 py-3 rounded-xl surface-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors cursor-pointer"
                  >
                    Registrar falha sem culpa
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 surface-card rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold mb-2">
                Como funciona a evolução
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                Não punimos você quando um dia é difícil. Se acontecer uma recaída, registre o que sentiu para entender o gatilho. Suas medalhas, pontos e fases permanecem salvos.
              </p>
              <div className="space-y-3 text-xs text-[var(--text-secondary)] border-t border-[var(--border-hairline)] pt-4">
                <div className="flex justify-between">
                  <span>Fase atual desbloqueada</span>
                  <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                    {profile.unlockedPhase} de 7
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sequência sem contato</span>
                  <span className="font-mono font-semibold text-[var(--accent-gold)] tabular-nums">
                    {profile.noContactStreak}d
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total concluído</span>
                  <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {profile.completedMissionsCount}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onOpenSOS}
              className="mt-6 w-full min-h-[44px] rounded-xl border border-amber-500/40 text-amber-600 dark:text-amber-300 text-xs font-semibold hover:bg-amber-500/10 transition-colors cursor-pointer"
            >
              Preciso de apoio agora
            </button>
          </div>
        </div>
      )}

      {/* TAB: 7 Fases */}
      {subTab === 'fases' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Phase list */}
          <div className="lg:col-span-5 space-y-2.5">
            {PHASES.map((phase) => {
              const unlocked = phase.id <= profile.unlockedPhase;
              const isSelected = phase.id === activePhase.id;
              const doneInPhase = phase.missions.filter((m) => completedMissionIds.has(m.id)).length;

              return (
                <button
                  key={phase.id}
                  onClick={() => setSelectedPhaseId(phase.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'surface-card border-amber-500/60'
                      : 'surface-subtle hover:opacity-95'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-0.5">
                      <span className={unlocked ? 'text-[var(--accent-gold)] font-semibold' : ''}>
                        {phase.numberLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {doneInPhase}/{phase.missions.length} concluídas
                      </span>
                    </div>
                    <p className="font-display text-lg font-semibold leading-snug break-words">
                      {phase.title}
                    </p>
                  </div>
                  {unlocked ? (
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected phase missions */}
          <div className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-7">
            <div className="mb-6">
              <p className="text-xs font-semibold text-[var(--accent-gold)] mb-1">
                {activePhase.numberLabel} · {isSelectedPhaseUnlocked ? 'Desbloqueada' : `Bloqueada (complete ${activePhase.minMissionsCompleted} missões)`}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-2">
                {activePhase.title}
              </h2>
              <p className="text-sm font-medium text-[var(--text-primary)] mb-1">
                Objetivo: {activePhase.objective}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {activePhase.description}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {activePhase.missions.map((mission) => {
                const isDone = completedMissionIds.has(mission.id);
                return (
                  <div key={mission.id} className="py-5 first:pt-2 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                        <span className="capitalize">{mission.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">+{mission.xp} pts</span>
                        <span aria-hidden="true">·</span>
                        <span>{mission.deadlineLabel}</span>
                      </div>
                      <h3 className="text-base font-semibold">{mission.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {mission.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {mission.actionType === 'reasons' && (
                        <button
                          onClick={() => changeSubTab('motivos')}
                          className="min-h-[40px] px-3.5 rounded-xl surface-subtle text-xs font-medium cursor-pointer"
                        >
                          Escrever lista
                        </button>
                      )}
                      {mission.actionType === 'letter' && (
                        <button
                          onClick={() => changeSubTab('carta')}
                          className="min-h-[40px] px-3.5 rounded-xl surface-subtle text-xs font-medium cursor-pointer"
                        >
                          Abrir carta
                        </button>
                      )}
                      {mission.actionType === 'breathing' && (
                        <button
                          onClick={onOpenSOS}
                          className="min-h-[40px] px-3.5 rounded-xl surface-subtle text-xs font-medium cursor-pointer"
                        >
                          Respirar
                        </button>
                      )}

                      {isDone ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 px-3 py-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Feito
                        </span>
                      ) : (
                        <button
                          disabled={!isSelectedPhaseUnlocked}
                          onClick={() =>
                            onOpenMissionAction({
                              id: mission.id,
                              phaseId: mission.phaseId,
                              title: mission.title,
                              description: mission.description,
                              xp: mission.xp,
                              isNoContactCore: mission.isNoContactCore,
                              mode: 'complete',
                            })
                          }
                          className="min-h-[42px] px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                        >
                          {isSelectedPhaseUnlocked ? 'Concluí' : 'Bloqueada'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: Plano 90 dias */}
      {subTab === 'plano90' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 pb-1">
            <button
              onClick={() => setRoadmapPhaseFilter(0)}
              className={`px-3 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                roadmapPhaseFilter === 0 ? 'bg-amber-500 text-slate-950 font-semibold' : 'surface-subtle text-[var(--text-secondary)]'
              }`}
            >
              Todos (90 dias)
            </button>
            {PHASES.map((p) => (
              <button
                key={p.id}
                onClick={() => setRoadmapPhaseFilter(p.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                  roadmapPhaseFilter === p.id ? 'bg-amber-500 text-slate-950 font-semibold' : 'surface-subtle text-[var(--text-secondary)]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredRoadmap.map((item) => {
              const isToday = item.day === profile.currentDayNumber;
              const isPast = item.day < profile.currentDayNumber || completedMissionIds.has(`daily_d${item.day}`);
              return (
                <div
                  key={item.day}
                  className={`rounded-2xl p-5 border ${
                    isToday ? 'surface-card border-amber-500/60' : 'surface-card'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-2">
                    <span className="font-mono tabular-nums font-semibold text-[var(--accent-gold)]">
                      Dia {String(item.day).padStart(2, '0')}
                    </span>
                    <span className="tabular-nums">
                      Fase {item.phaseId} · +{item.xp} pts
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug mb-1.5">{item.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
                  {isPast && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-3">
                      Concluído na sua jornada
                    </p>
                  )}
                  {isToday && !isPast && (
                    <p className="text-xs text-[var(--accent-gold)] font-semibold mt-3">
                      Missão ativa hoje
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: Meus Motivos */}
      {subTab === 'motivos' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <form onSubmit={(e) => void handleAddReason(e)} className="lg:col-span-5 surface-card rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold">
              Por que decidi seguir em frente
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Esta lista também aparece dentro do botão de emergência para ajudar você a lembrar da verdade nos momentos de saudade.
            </p>
            <div>
              <label htmlFor="reason-text" className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                Seu motivo
              </label>
              <textarea
                id="reason-text"
                rows={4}
                maxLength={300}
                value={reasonText}
                onChange={(e) => setReasonText(e.target.value)}
                placeholder="Ex.: Eu mereço alguém que me escolha com clareza todos os dias, sem me deixar ansioso."
                className="w-full p-3.5 rounded-xl surface-subtle text-sm focus:outline-none focus:border-amber-500/60 resize-none"
              />
            </div>
            <div>
              <span className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                Valor protegido
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_LABELS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setReasonCat(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      reasonCat === cat.id
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'surface-subtle text-[var(--text-secondary)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="submit"
              disabled={savingReason || reasonText.trim().length < 2}
              className="w-full min-h-[46px] rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {savingReason ? 'Salvando...' : 'Adicionar motivo'}
            </button>
          </form>

          <div className="lg:col-span-7 surface-card rounded-3xl p-4 sm:p-6">
            <h3 className="font-display text-xl font-semibold mb-4">
              Sua lista pessoal ({reasons.length})
            </h3>
            {reasons.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)] py-8 text-center">
                Nenhum motivo cadastrado ainda. Escreva o primeiro ao lado para fortalecer seu recomeço.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--border-hairline)]">
                {reasons.map((r) => (
                  <li key={r.id} className="py-4 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <span className="text-xs text-[var(--accent-gold)] font-medium capitalize">
                        {r.category}
                      </span>
                      <p className="text-sm text-[var(--text-primary)] mt-1 leading-relaxed break-words">
                        {r.text}
                      </p>
                    </div>
                    <button
                      onClick={() => void onDeleteReason(r.id)}
                      aria-label="Excluir motivo"
                      className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB: Carta de despedida */}
      {subTab === 'carta' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <form onSubmit={(e) => void handleSaveLetter(e)} className="lg:col-span-7 surface-card rounded-3xl p-4 sm:p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold">
              Carta de despedida (sem enviar)
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Diga tudo o que ficou guardado no peito. Este espaço é 100% privado e serve para encerrar o ciclo com dignidade e paz.
            </p>
            <input
              type="text"
              maxLength={120}
              value={letterTitle}
              onChange={(e) => setLetterTitle(e.target.value)}
              className="w-full min-h-[44px] px-4 rounded-xl surface-subtle text-sm font-medium focus:outline-none focus:border-amber-500/60"
            />
            <textarea
              rows={9}
              maxLength={5000}
              value={letterContent}
              onChange={(e) => setLetterContent(e.target.value)}
              placeholder="Escreva com sinceridade o que precisa ser solto..."
              className="w-full p-4 rounded-xl surface-subtle text-sm leading-relaxed focus:outline-none focus:border-amber-500/60 resize-y"
            />
            <button
              type="submit"
              disabled={savingLetter || letterContent.trim().length < 5}
              className="min-h-[48px] px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              {savingLetter ? 'Guardando carta...' : 'Guardar carta privada'}
            </button>
          </form>

          <div className="lg:col-span-5 surface-card rounded-3xl p-4 sm:p-6">
            <h3 className="font-display text-xl font-semibold mb-4">
              Cartas guardadas ({letters.length})
            </h3>
            {letters.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)] py-8 text-center">
                Suas cartas ficarão guardadas com total privacidade aqui.
              </p>
            ) : (
              <div className="space-y-4">
                {letters.map((letter) => (
                  <div key={letter.id} className="surface-subtle rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-sm min-w-0 flex-1 break-words">{letter.title}</h4>
                      <button
                        onClick={() => void onDeleteLetter(letter.id)}
                        aria-label="Excluir carta"
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-rose-500 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] whitespace-pre-wrap break-words leading-relaxed line-clamp-6">
                      {letter.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
