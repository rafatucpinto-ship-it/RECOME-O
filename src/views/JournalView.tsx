import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check } from 'lucide-react';
import { BackButton } from '../components/BackButton';
import { formatShortDateBR, getTodayKey } from '../data/journeyData';
import type { JournalEntry } from '../types/app';

const MOODS = [
  { score: 1, label: 'Muito difícil' },
  { score: 2, label: 'Saudoso' },
  { score: 3, label: 'Oscilando' },
  { score: 4, label: 'Mais calmo' },
  { score: 5, label: 'Forte e em paz' },
];

export function JournalView({
  entries,
  onSaveEntry,
  onBack,
  backLabel = 'Voltar',
}: {
  entries: JournalEntry[];
  onSaveEntry: (entry: {
    id?: string;
    dateKey: string;
    moodScore: number;
    moodLabel: string;
    wantedContact: boolean;
    controlledImpulse: boolean;
    selfCareAction: string;
    biggestVictory: string;
    notes: string;
  }) => Promise<void>;
  onBack: () => void;
  backLabel?: string;
}) {
  const todayKey = getTodayKey();
  const todayEntry = entries.find((e) => e.dateKey === todayKey);

  const [moodScore, setMoodScore] = useState(todayEntry?.moodScore ?? 3);
  const [wantedContact, setWantedContact] = useState(todayEntry?.wantedContact ?? false);
  const [controlledImpulse, setControlledImpulse] = useState(todayEntry?.controlledImpulse ?? true);
  const [selfCareAction, setSelfCareAction] = useState(todayEntry?.selfCareAction ?? '');
  const [biggestVictory, setBiggestVictory] = useState(todayEntry?.biggestVictory ?? '');
  const [notes, setNotes] = useState(todayEntry?.notes ?? '');
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const chartData = useMemo(() => {
    return [...entries]
      .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
      .slice(-14)
      .map((entry) => ({
        date: formatShortDateBR(entry.dateKey),
        humor: entry.moodScore,
        label: entry.moodLabel,
      }));
  }, [entries]);

  const controlledCount = entries.filter((e) => e.controlledImpulse).length;
  const averageMood =
    entries.length > 0
      ? (entries.reduce((acc, e) => acc + e.moodScore, 0) / entries.length).toFixed(1)
      : '—';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setSavedFeedback(false);
    try {
      const moodMeta = MOODS.find((m) => m.score === moodScore) ?? MOODS[2];
      await onSaveEntry({
        id: todayEntry?.id,
        dateKey: todayKey,
        moodScore,
        moodLabel: moodMeta.label,
        wantedContact,
        controlledImpulse,
        selfCareAction,
        biggestVictory,
        notes,
      });
      setSavedFeedback(true);
      window.setTimeout(() => setSavedFeedback(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-3">
        <BackButton onClick={onBack} label={backLabel} />
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Diário emocional</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Escrever o que sente transforma ansiedade difusa em clareza real.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Daily Check-in Form */}
        <form onSubmit={(e) => void handleSubmit(e)} className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold">Registro de hoje</h2>
            <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
              {formatShortDateBR(todayKey)}
            </span>
          </div>

          {/* 1. Como estou me sentindo? */}
          <div>
            <label className="block text-sm font-semibold mb-3">
              Como estou me sentindo hoje?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {MOODS.map((m, idx) => {
                const selected = moodScore === m.score;
                return (
                  <button
                    key={m.score}
                    type="button"
                    onClick={() => setMoodScore(m.score)}
                    className={`min-h-[58px] px-2.5 py-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      selected
                        ? 'bg-amber-500 border-amber-500 text-slate-950 font-semibold'
                        : 'surface-subtle text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="block font-mono text-base tabular-nums">{m.score}</span>
                    <span className="block text-[11px] leading-tight mt-0.5 break-words">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2 & 3. Yes/No Impulse Questions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="surface-subtle rounded-2xl p-4">
              <p className="text-xs font-semibold mb-3">Senti vontade de procurar a pessoa?</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setWantedContact(true)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer ${
                    wantedContact ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-amber-500/50' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setWantedContact(false)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer ${
                    !wantedContact ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-emerald-500/50' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Não
                </button>
              </div>
            </div>

            <div className="surface-subtle rounded-2xl p-4">
              <p className="text-xs font-semibold mb-3">Consegui controlar meus impulsos?</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setControlledImpulse(true)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer ${
                    controlledImpulse ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-emerald-500/50' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setControlledImpulse(false)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer ${
                    !controlledImpulse ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-amber-500/50' : 'text-[var(--text-muted)]'
                  }`}
                >
                  Não
                </button>
              </div>
            </div>
          </div>

          {/* 4. O que fiz hoje por mim? */}
          <div>
            <label htmlFor="self-care" className="block text-sm font-semibold mb-2">
              O que fiz hoje por mim?
            </label>
            <input
              id="self-care"
              type="text"
              maxLength={800}
              value={selfCareAction}
              onChange={(e) => setSelfCareAction(e.target.value)}
              placeholder="Ex.: Fiz uma caminhada, preparei um café tranquilo, li 20 minutos..."
              className="w-full min-h-[46px] px-4 rounded-xl surface-subtle text-sm focus:outline-none focus:border-amber-500/60"
            />
          </div>

          {/* 5. Qual foi minha maior vitória do dia? */}
          <div>
            <label htmlFor="biggest-victory" className="block text-sm font-semibold mb-2">
              Qual foi minha maior vitória do dia?
            </label>
            <input
              id="biggest-victory"
              type="text"
              maxLength={800}
              value={biggestVictory}
              onChange={(e) => setBiggestVictory(e.target.value)}
              placeholder="Ex.: Não abri o perfil mesmo quando fiquei ansioso à tarde."
              className="w-full min-h-[46px] px-4 rounded-xl surface-subtle text-sm focus:outline-none focus:border-amber-500/60"
            />
          </div>

          {/* Free notes */}
          <div>
            <label htmlFor="journal-notes" className="block text-sm font-semibold mb-2">
              Desabafo livre
            </label>
            <textarea
              id="journal-notes"
              rows={4}
              maxLength={2000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Coloque no papel tudo o que está passando pela sua mente..."
              className="w-full p-4 rounded-xl surface-subtle text-sm leading-relaxed focus:outline-none focus:border-amber-500/60 resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="min-h-[48px] px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              {saving ? 'Salvando...' : todayEntry ? 'Atualizar registro de hoje' : 'Salvar registro'}
            </button>
            {savedFeedback && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="w-4 h-4" />
                Diário salvo com segurança
              </span>
            )}
          </div>
        </form>

        {/* Chart & KPIs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="surface-card rounded-3xl p-6">
            <h2 className="font-display text-xl font-semibold mb-1">
              Evolução emocional
            </h2>
            <p className="text-xs text-[var(--text-muted)] mb-5">
              Histórico dos últimos 14 registros (escala 1 a 5)
            </p>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="surface-subtle rounded-2xl p-3.5">
                <p className="text-xs text-[var(--text-muted)]">Média emocional</p>
                <p className="font-mono text-2xl font-semibold tabular-nums mt-0.5">{averageMood}</p>
              </div>
              <div className="surface-subtle rounded-2xl p-3.5">
                <p className="text-xs text-[var(--text-muted)]">Impulsos vencidos</p>
                <p className="font-mono text-2xl font-semibold tabular-nums mt-0.5">
                  {controlledCount}
                  <span className="font-sans text-xs font-normal text-[var(--text-muted)]">/{entries.length}</span>
                </p>
              </div>
            </div>

            {chartData.length >= 2 ? (
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0E1428',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '12px',
                        color: '#F3F5FA',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="humor"
                      stroke="#D4AF37"
                      strokeWidth={2.5}
                      fill="url(#moodGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-44 rounded-2xl surface-subtle flex items-center justify-center p-5 text-center text-xs text-[var(--text-muted)]">
                Registre pelo menos 2 dias para visualizar o gráfico da sua evolução emocional.
              </div>
            )}
          </div>

          {/* Previous Entries */}
          <div className="surface-card rounded-3xl p-6">
            <h3 className="font-display text-xl font-semibold mb-4">
              Registros anteriores ({entries.length})
            </h3>
            {entries.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">
                Seu histórico aparecerá aqui assim que você salvar seu primeiro registro.
              </p>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <div key={entry.id} className="surface-subtle rounded-2xl p-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-mono text-[var(--accent-gold)] font-semibold tabular-nums">
                        {formatShortDateBR(entry.dateKey)}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {entry.moodLabel} ({entry.moodScore}/5)
                      </span>
                    </div>
                    {entry.biggestVictory && (
                      <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                        <strong>Vitória:</strong> {entry.biggestVictory}
                      </p>
                    )}
                    {entry.selfCareAction && (
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                        <strong>Por mim:</strong> {entry.selfCareAction}
                      </p>
                    )}
                    {entry.notes && (
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-1.5">
                        {entry.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
