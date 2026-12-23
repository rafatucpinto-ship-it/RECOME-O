import { useState } from 'react';
import {
  Bell,
  CalendarPlus,
  Check,
  LogOut,
  Moon,
  Plus,
  ShieldCheck,
  Sun,
  Trash2,
} from 'lucide-react';
import { AvatarDisplay } from '../components/AvatarDisplay';
import { BackButton } from '../components/BackButton';
import { IOSInstallGuideModal, PWAInstallButton } from '../components/PWAControls';
import { AVATAR_PRESETS } from '../data/journeyData';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  downloadIOSCalendarReminders,
  getNotificationPermission,
  getReminderMessageForTime,
  requestNotificationPermission,
  showLocalNotification,
} from '../lib/notifications';
import type {
  AvatarPreset,
  NotificationFrequency,
  ThemeMode,
  UserProfile,
} from '../types/app';

export function ProfileView({
  profile,
  userEmail,
  onBack,
  backLabel = 'Voltar',
  onUpdatePreferences,
  onSignOut,
}: {
  profile: UserProfile;
  userEmail: string;
  onBack: () => void;
  backLabel?: string;
  onUpdatePreferences: (updates: {
    displayName?: string;
    avatarPreset?: AvatarPreset;
    theme?: ThemeMode;
    notificationsEnabled?: boolean;
    notificationTimes?: string[];
    notificationFrequency?: NotificationFrequency;
  }) => Promise<void>;
  onSignOut: () => Promise<void>;
}) {
  const [nameInput, setNameInput] = useState(profile.displayName);
  const [savingName, setSavingName] = useState(false);
  const [nameSaved, setNameSaved] = useState(false);
  const [newTime, setNewTime] = useState('15:00');
  const [notifFeedback, setNotifFeedback] = useState('');
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const { isIOS, isInstalled, isIOSNonSafari } = usePWAInstall();
  const permission = getNotificationPermission();

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || savingName) return;
    setSavingName(true);
    try {
      await onUpdatePreferences({ displayName: nameInput.trim() });
      setNameSaved(true);
      window.setTimeout(() => setNameSaved(false), 2500);
    } finally {
      setSavingName(false);
    }
  };

  const handleToggleNotifications = async () => {
    setNotifFeedback('');
    if (!profile.notificationsEnabled) {
      const result = await requestNotificationPermission();
      if (result === 'ios-install-required') {
        setShowIOSGuide(true);
        setNotifFeedback('No iPhone, instale o app na Tela de Início para liberar as notificações.');
        return;
      }
      if (result === 'granted') {
        await onUpdatePreferences({ notificationsEnabled: true });
        await showLocalNotification(
          'RECOMEÇO',
          'Notificações ativadas. Estaremos ao seu lado nos horários escolhidos.'
        );
        setNotifFeedback('Notificações ativadas com sucesso.');
      } else if (result === 'unsupported') {
        setNotifFeedback('Este navegador não oferece suporte a notificações push. Use os lembretes do Calendário abaixo.');
      } else {
        setNotifFeedback('Permissão negada no dispositivo. Ative em Ajustes > Notificações > RECOMEÇO.');
      }
    } else {
      await onUpdatePreferences({ notificationsEnabled: false });
      setNotifFeedback('Notificações pausadas.');
    }
  };

  const handleAddTime = async () => {
    if (profile.notificationTimes.includes(newTime) || profile.notificationTimes.length >= 6) return;
    const next = [...profile.notificationTimes, newTime].sort();
    await onUpdatePreferences({ notificationTimes: next });
  };

  const handleRemoveTime = async (time: string) => {
    const next = profile.notificationTimes.filter((t) => t !== time);
    await onUpdatePreferences({ notificationTimes: next.length > 0 ? next : ['08:00'] });
  };

  const handleTestNotification = async () => {
    if (permission === 'ios-install-required') {
      setShowIOSGuide(true);
      return;
    }
    const sampleTime = profile.notificationTimes[0] ?? '08:00';
    const sent = await showLocalNotification('RECOMEÇO · Lembrete', getReminderMessageForTime(sampleTime));
    setNotifFeedback(
      sent
        ? 'Notificação de teste enviada!'
        : 'Ative as notificações primeiro para testar.'
    );
  };

  const handleExportCalendarAlarms = () => {
    downloadIOSCalendarReminders(profile.notificationTimes, 90);
    setNotifFeedback('Arquivo de lembretes gerado! Abra para adicionar os alarmes diários no Calendário do iPhone.');
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-3">
        <BackButton onClick={onBack} label={backLabel} />
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Perfil e ajustes</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Personalize sua experiência, aparência e lembretes diários.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Identity & Theme */}
        <div className="lg:col-span-6 space-y-5">
          <div className="surface-card rounded-3xl p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4 mb-6">
              <AvatarDisplay
                preset={profile.avatarPreset}
                photoURL={profile.photoURL}
                name={profile.displayName}
                size="lg"
              />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug break-words">
                  {profile.displayName}
                </h2>
                <p className="text-xs text-[var(--text-muted)] break-all">{userEmail}</p>
              </div>
            </div>

            <form onSubmit={(e) => void handleSaveName(e)} className="space-y-4 mb-6">
              <div>
                <label htmlFor="display-name" className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  Como prefere ser chamado?
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="display-name"
                    type="text"
                    maxLength={80}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="flex-1 min-w-0 w-full min-h-[44px] px-4 rounded-xl surface-subtle text-sm focus:outline-none focus:border-amber-500/60"
                  />
                  <button
                    type="submit"
                    disabled={savingName || !nameInput.trim()}
                    className="min-h-[44px] px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer shrink-0"
                  >
                    Salvar
                  </button>
                </div>
                {nameSaved && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Nome atualizado
                  </p>
                )}
              </div>
            </form>

            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)] mb-3">
                Escolha seu avatar
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {AVATAR_PRESETS.map((preset) => {
                  const selected = profile.avatarPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => void onUpdatePreferences({ avatarPreset: preset.id })}
                      className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-colors cursor-pointer ${
                        selected ? 'border-amber-500/70 surface-subtle' : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <AvatarDisplay preset={preset.id} name={preset.label} size="sm" />
                      <span className="text-[11px] text-[var(--text-secondary)]">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Theme & App Installation */}
          <div className="surface-card rounded-3xl p-4 sm:p-6 space-y-5">
            <div>
              <h3 className="font-display text-xl font-semibold mb-1">Aparência</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">
                Alterne entre o tema escuro acolhedor e o tema claro luminoso.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => void onUpdatePreferences({ theme: 'dark' })}
                  className={`min-h-[48px] px-4 rounded-xl border flex items-center justify-center gap-2 text-sm font-medium cursor-pointer transition-colors ${
                    profile.theme === 'dark'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                      : 'surface-subtle text-[var(--text-secondary)]'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  Tema escuro
                </button>
                <button
                  onClick={() => void onUpdatePreferences({ theme: 'light' })}
                  className={`min-h-[48px] px-4 rounded-xl border flex items-center justify-center gap-2 text-sm font-medium cursor-pointer transition-colors ${
                    profile.theme === 'light'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-semibold'
                      : 'surface-subtle text-[var(--text-secondary)]'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  Tema claro
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)]">
              <PWAInstallButton />
            </div>
          </div>
        </div>

        {/* Notifications & Security */}
        <div className="lg:col-span-6 space-y-5">
          <div className="surface-card rounded-3xl p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-semibold flex items-center gap-2 leading-snug">
                  <Bell className="w-4 h-4 text-[var(--accent-gold)]" />
                  Notificações inteligentes
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Lembretes diários personalizados para fortalecer sua mente nos momentos mais sensíveis.
                </p>
              </div>
              <button
                onClick={() => void handleToggleNotifications()}
                className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                  profile.notificationsEnabled
                    ? 'bg-amber-500 text-slate-950'
                    : 'surface-subtle text-[var(--text-primary)]'
                }`}
              >
                {profile.notificationsEnabled ? 'Ativadas' : 'Ativar'}
              </button>
            </div>

            {notifFeedback && (
              <p className="text-xs text-[var(--accent-gold)] font-medium">{notifFeedback}</p>
            )}

            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                Frequência desejada
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'gentle' as const, label: 'Suave' },
                  { id: 'daily' as const, label: 'Diária' },
                  { id: 'intensive' as const, label: 'Intensiva' },
                ].map((freq) => (
                  <button
                    key={freq.id}
                    onClick={() => void onUpdatePreferences({ notificationFrequency: freq.id })}
                    className={`min-h-[40px] rounded-xl text-xs font-medium cursor-pointer ${
                      profile.notificationFrequency === freq.id
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'surface-subtle text-[var(--text-secondary)]'
                    }`}
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                Horários programados ({profile.notificationTimes.length}/6)
              </p>
              <div className="space-y-2 mb-3">
                {profile.notificationTimes.map((time) => (
                  <div
                    key={time}
                    className="surface-subtle rounded-xl p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-sm font-semibold text-[var(--accent-gold)] tabular-nums">
                        {time}
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                        {getReminderMessageForTime(time)}
                      </p>
                    </div>
                    <button
                      onClick={() => void handleRemoveTime(time)}
                      aria-label={`Remover horário ${time}`}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-rose-500 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="flex-1 min-w-0 w-full min-h-[42px] px-3 rounded-xl surface-subtle text-sm font-mono tabular-nums"
                />
                <button
                  onClick={() => void handleAddTime()}
                  disabled={profile.notificationTimes.length >= 6}
                  className="min-h-[42px] px-4 rounded-xl surface-subtle text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar
                </button>
              </div>
            </div>

            {isIOS && !isInstalled && (
              <div className="rounded-2xl p-4 bg-amber-500/10 border border-amber-500/30 space-y-2.5">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Importante para iPhone / iPad
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  No iOS 16.4+, as notificações push só funcionam depois que você adiciona o RECOMEÇO à Tela de Início e abre pelo ícone instalado.
                </p>
                <button
                  onClick={() => setShowIOSGuide(true)}
                  className="min-h-[38px] px-3.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold cursor-pointer"
                >
                  Ver como instalar no iPhone
                </button>
              </div>
            )}

            <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[var(--text-muted)]">
                  Status:{' '}
                  {permission === 'granted'
                    ? 'Autorizado'
                    : permission === 'ios-install-required'
                    ? 'Requer instalar na Tela de Início'
                    : permission === 'denied'
                    ? 'Bloqueado nos Ajustes'
                    : permission === 'unsupported'
                    ? 'Indisponível neste navegador'
                    : 'Aguardando permissão'}
                </span>
                <button
                  onClick={() => void handleTestNotification()}
                  className="min-h-[38px] px-3.5 rounded-lg border border-amber-500/40 text-amber-600 dark:text-amber-300 text-xs font-medium hover:bg-amber-500/10 cursor-pointer"
                >
                  Enviar teste agora
                </button>
              </div>

              <button
                onClick={handleExportCalendarAlarms}
                className="w-full min-h-[44px] px-4 rounded-xl surface-subtle hover:border-amber-500/50 border border-[var(--border-hairline)] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>Adicionar alarmes diários ao Calendário (iOS)</span>
              </button>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                Dica: ao adicionar ao Calendário do iPhone, você recebe alertas na tela bloqueada nos horários exatos por 90 dias, mesmo com o aplicativo fechado.
              </p>
            </div>
          </div>

          <IOSInstallGuideModal
            open={showIOSGuide}
            onClose={() => setShowIOSGuide(false)}
            isNonSafari={isIOSNonSafari}
          />

          {/* Privacy & Sign out */}
          <div className="surface-card rounded-3xl p-4 sm:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[var(--accent-indigo)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold">Privacidade e segurança</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                  Seu diário, cartas de despedida e motivos pessoais pertencem exclusivamente à sua conta e não são visíveis por nenhum outro usuário.
                </p>
              </div>
            </div>

            <button
              onClick={() => void onSignOut()}
              className="w-full min-h-[46px] rounded-xl surface-subtle hover:bg-rose-500/10 hover:text-rose-500 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sair da conta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
