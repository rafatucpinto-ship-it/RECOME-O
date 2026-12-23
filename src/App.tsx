import { useCallback, useEffect, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Award,
  BookHeart,
  Compass,
  Home,
  ShieldAlert,
  User as UserIcon,
} from 'lucide-react';
import { AuthGate } from './components/AuthGate';
import { EmergencySOSModal } from './components/EmergencySOSModal';
import {
  MissionActionModal,
  type ActiveMissionTarget,
} from './components/MissionActionModal';
import { IOSInstallPromptBanner, OfflineBanner } from './components/PWAControls';
import { PhaseUnlockModal } from './components/PhaseUnlockModal';
import { getTodayKey } from './data/journeyData';
import { auth, googleProvider } from './lib/firebase';
import {
  addReason,
  deleteLetter,
  fetchJournalEntries,
  fetchLetters,
  fetchReasons,
  fetchUserMissionLogs,
  getOrCreateUserProfile,
  recordMissionLog,
  removeReason,
  saveJournalEntry,
  saveLetter,
  updateUserProfilePreferences,
} from './lib/firestoreService';
import { getReminderMessageForTime, showLocalNotification } from './lib/notifications';
import type {
  AvatarPreset,
  FarewellLetter,
  JournalEntry,
  MissionFeeling,
  MissionLog,
  MoveOnReason,
  NavTab,
  NotificationFrequency,
  ReasonCategory,
  ThemeMode,
  UserProfile,
} from './types/app';
import { EvolutionView } from './views/EvolutionView';
import { HomeView } from './views/HomeView';
import { JournalView } from './views/JournalView';
import { MissionsView } from './views/MissionsView';
import { ProfileView } from './views/ProfileView';

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'missoes', label: 'Missões', icon: Compass },
  { id: 'evolucao', label: 'Evolução', icon: Award },
  { id: 'diario', label: 'Diário', icon: BookHeart },
  { id: 'perfil', label: 'Perfil', icon: UserIcon },
];

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [missionLogs, setMissionLogs] = useState<MissionLog[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [reasons, setReasons] = useState<MoveOnReason[]>([]);
  const [letters, setLetters] = useState<FarewellLetter[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const [activeTab, setActiveTab] = useState<NavTab>('inicio');
  const [tabHistory, setTabHistory] = useState<NavTab[]>([]);
  const [sosOpen, setSosOpen] = useState(false);
  const [activeMissionTarget, setActiveMissionTarget] = useState<ActiveMissionTarget | null>(null);
  const [unlockedPhaseModal, setUnlockedPhaseModal] = useState<number | null>(null);

  const navigateToTab = useCallback((nextTab: NavTab) => {
    setActiveTab((current) => {
      if (current === nextTab) return current;
      setTabHistory((prev) => [...prev.slice(-19), current]);
      if (typeof window !== 'undefined') {
        window.history.pushState({ tab: nextTab }, '');
      }
      return nextTab;
    });
  }, []);

  const handleBack = useCallback(() => {
    if (tabHistory.length > 0) {
      const previous = tabHistory[tabHistory.length - 1];
      setTabHistory((prev) => prev.slice(0, -1));
      setActiveTab(previous);
      return;
    }
    setActiveTab('inicio');
  }, [tabHistory]);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const stateTab = (event.state as { tab?: NavTab } | null)?.tab;
      if (stateTab) {
        setActiveTab(stateTab);
        setTabHistory((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
      } else {
        setActiveTab('inicio');
        setTabHistory([]);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const getBackLabel = (): string => {
    const previous = tabHistory[tabHistory.length - 1];
    if (!previous) return 'Voltar para Início';
    const match = NAV_ITEMS.find((i) => i.id === previous);
    return match ? `Voltar para ${match.label}` : 'Voltar';
  };

  // Sync theme class on <html>
  const applyTheme = useCallback((mode: ThemeMode) => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'dark' ? '#070B16' : '#F5F6FA');
    }
  }, []);

  useEffect(() => {
    applyTheme(profile?.theme ?? 'dark');
  }, [profile?.theme, applyTheme]);

  // Listen to Firebase Auth state and capture redirect result (mobile/Vercel fallback)
  useEffect(() => {
    void getRedirectResult(auth).catch((err: unknown) => {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/unauthorized-domain') {
        const host = window.location.hostname;
        setAuthError(
          `Domínio não autorizado no Firebase (${host}). Adicione "${host}" em Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code) {
        setAuthError(`Não foi possível concluir o login (${code}). Tente novamente.`);
      }
    });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load user data when authenticated
  useEffect(() => {
    if (!authReady || !user) {
      setProfile(null);
      setMissionLogs([]);
      setJournalEntries([]);
      setReasons([]);
      setLetters([]);
      return;
    }

    let cancelled = false;
    const loadAll = async () => {
      setDataLoading(true);
      setDataError('');
      try {
        const userProfile = await getOrCreateUserProfile(
          user.uid,
          user.displayName || user.email?.split('@')[0] || 'Viajante',
          user.photoURL || undefined
        );
        const [logs, entries, userReasons, userLetters] = await Promise.all([
          fetchUserMissionLogs(user.uid),
          fetchJournalEntries(user.uid),
          fetchReasons(user.uid),
          fetchLetters(user.uid),
        ]);
        if (!cancelled) {
          setProfile(userProfile);
          setMissionLogs(logs);
          setJournalEntries(entries);
          setReasons(userReasons);
          setLetters(userLetters);
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setDataError('Não foi possível carregar seus dados agora. Tente recarregar a página.');
        }
      } finally {
        if (!cancelled) {
          setDataLoading(false);
        }
      }
    };

    void loadAll();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Check smart notification schedule once per minute
  useEffect(() => {
    if (!profile?.notificationsEnabled || profile.notificationTimes.length === 0) return;
    const checkSchedule = async () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${hh}:${mm}`;
      if (!profile.notificationTimes.includes(currentTime)) return;
      const sentKey = `recomeco_notif_${getTodayKey(now)}_${currentTime}`;
      if (localStorage.getItem(sentKey)) return;
      const sent = await showLocalNotification('RECOMEÇO', getReminderMessageForTime(currentTime));
      if (sent) {
        localStorage.setItem(sentKey, '1');
      }
    };
    const interval = window.setInterval(() => {
      void checkSchedule();
    }, 30000);
    return () => window.clearInterval(interval);
  }, [profile?.notificationsEnabled, profile?.notificationTimes]);

  const formatAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code ?? '';
    const host = window.location.hostname;
    if (code === 'auth/unauthorized-domain') {
      return `Domínio "${host}" ainda não está autorizado no Firebase. Adicione-o em Firebase Console → Authentication → Settings → Authorized domains.`;
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Janela de login fechada antes de concluir. Tente novamente.';
    }
    if (code === 'auth/cancelled-popup-request') {
      return 'Login interrompido por outra tentativa. Clique em Entrar com Google novamente.';
    }
    if (code === 'auth/popup-blocked') {
      return 'O navegador bloqueou a janela de login. Permita pop-ups para este site e tente novamente.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Falha de conexão ao conectar com o Google. Verifique sua internet e tente novamente.';
    }
    if (code === 'auth/web-storage-unsupported') {
      return 'Armazenamento bloqueado neste navegador. Desative o modo privado ou permita cookies para continuar.';
    }
    if (code) {
      return `Não foi possível concluir o login com o Google (${code}).`;
    }
    return 'Não foi possível concluir o login com o Google. Tente novamente.';
  };

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      const isInIframe = window.self !== window.top;

      // Fallback to redirect when popup is blocked or unsupported outside iframe (e.g. Vercel on iOS)
      if (
        !isInIframe &&
        (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment')
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          setAuthError(formatAuthError(redirectErr));
          return;
        }
      }

      console.error('Firebase Auth Error:', code, err);
      setAuthError(formatAuthError(err));
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setActiveTab('inicio');
  };

  const handleMissionSubmit = async (feeling: MissionFeeling, reflection: string) => {
    if (!user || !profile || !activeMissionTarget) return;
    const result = await recordMissionLog({
      uid: user.uid,
      profile,
      missionId: activeMissionTarget.id,
      phaseId: activeMissionTarget.phaseId,
      title: activeMissionTarget.title,
      status: activeMissionTarget.mode === 'complete' ? 'completed' : 'relapsed',
      xpAwarded: activeMissionTarget.xp,
      reflection,
      feeling,
      isNoContactCore: activeMissionTarget.isNoContactCore,
    });
    setProfile((prev) => (prev ? { ...prev, ...result.newProfileFields } : prev));
    setMissionLogs((prev) => [result.newLog, ...prev]);
    if (result.unlockedNewPhase) {
      setUnlockedPhaseModal(result.unlockedNewPhase);
    }
  };

  const handleSaveJournal = async (entry: {
    id?: string;
    dateKey: string;
    moodScore: number;
    moodLabel: string;
    wantedContact: boolean;
    controlledImpulse: boolean;
    selfCareAction: string;
    biggestVictory: string;
    notes: string;
  }) => {
    if (!user) return;
    const saved = await saveJournalEntry(user.uid, entry);
    setJournalEntries((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      if (exists) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [saved, ...prev];
    });
  };

  const handleAddReason = async (text: string, category: ReasonCategory) => {
    if (!user) return;
    const created = await addReason(user.uid, text, category);
    setReasons((prev) => [created, ...prev]);
  };

  const handleDeleteReason = async (reasonId: string) => {
    if (!user) return;
    await removeReason(user.uid, reasonId);
    setReasons((prev) => prev.filter((r) => r.id !== reasonId));
  };

  const handleSaveLetter = async (title: string, content: string) => {
    if (!user) return;
    const saved = await saveLetter(user.uid, title, content);
    setLetters((prev) => [saved, ...prev]);
  };

  const handleDeleteLetter = async (letterId: string) => {
    if (!user) return;
    await deleteLetter(user.uid, letterId);
    setLetters((prev) => prev.filter((l) => l.id !== letterId));
  };

  const handleUpdatePreferences = async (updates: {
    displayName?: string;
    avatarPreset?: AvatarPreset;
    theme?: ThemeMode;
    notificationsEnabled?: boolean;
    notificationTimes?: string[];
    notificationFrequency?: NotificationFrequency;
  }) => {
    if (!user || !profile) return;
    if (updates.theme) applyTheme(updates.theme);
    await updateUserProfilePreferences(user.uid, updates);
    setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  if (!authReady) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <div className="text-center">
          <p className="font-display text-2xl font-semibold tracking-tight text-[var(--accent-gold)]">
            RECOMEÇO
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-2">Preparando seu espaço seguro...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthGate
        onSignIn={handleSignIn}
        isSigningIn={isSigningIn}
        authError={authError}
      />
    );
  }

  if (dataLoading || !profile) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)] p-6">
        <div className="text-center max-w-sm">
          <p className="font-display text-2xl font-semibold text-[var(--accent-gold)] mb-2">
            RECOMEÇO
          </p>
          {dataError ? (
            <div className="space-y-4">
              <p className="text-sm text-rose-500">{dataError}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm cursor-pointer"
              >
                Tentar novamente
              </button>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              Carregando sua jornada pessoal...
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <OfflineBanner />

      {/* Top Navigation Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-[var(--bg-surface)]/88 backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-6xl mx-auto h-full px-3.5 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
          <button
            onClick={() => navigateToTab('inicio')}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            RECOMEÇO
          </button>

          <nav className="hidden md:flex items-center gap-6" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToTab(item.id)}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-amber-500 text-[var(--text-primary)] font-semibold'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setSosOpen(true)}
            className="min-h-[38px] px-3 sm:px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>Apoio agora</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full min-w-0 max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-7 pb-24 md:pb-10">
        <IOSInstallPromptBanner />
        {activeTab === 'inicio' && (
          <HomeView
            profile={profile}
            missionLogs={missionLogs}
            onNavigate={navigateToTab}
            onOpenSOS={() => setSosOpen(true)}
            onOpenMissionAction={setActiveMissionTarget}
          />
        )}
        {activeTab === 'missoes' && (
          <MissionsView
            profile={profile}
            missionLogs={missionLogs}
            reasons={reasons}
            letters={letters}
            onBack={handleBack}
            backLabel={getBackLabel()}
            onOpenMissionAction={setActiveMissionTarget}
            onOpenSOS={() => setSosOpen(true)}
            onAddReason={handleAddReason}
            onDeleteReason={handleDeleteReason}
            onSaveLetter={handleSaveLetter}
            onDeleteLetter={handleDeleteLetter}
          />
        )}
        {activeTab === 'evolucao' && (
          <EvolutionView
            profile={profile}
            missionLogs={missionLogs}
            onBack={handleBack}
            backLabel={getBackLabel()}
          />
        )}
        {activeTab === 'diario' && (
          <JournalView
            entries={journalEntries}
            onSaveEntry={handleSaveJournal}
            onBack={handleBack}
            backLabel={getBackLabel()}
          />
        )}
        {activeTab === 'perfil' && (
          <ProfileView
            profile={profile}
            userEmail={user.email || ''}
            onBack={handleBack}
            backLabel={getBackLabel()}
            onUpdatePreferences={handleUpdatePreferences}
            onSignOut={handleSignOut}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar — 5 destinations */}
      <nav
        aria-label="Menu inferior"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-surface)]/92 backdrop-blur-md border-t border-[var(--border-hairline)] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateToTab(item.id)}
                className={`min-h-[48px] px-0.5 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active ? 'text-[var(--accent-gold)]' : 'text-[var(--text-muted)]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-[10px] font-medium leading-tight text-center">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Interactive Modals */}
      <EmergencySOSModal
        open={sosOpen}
        onClose={() => setSosOpen(false)}
        reasons={reasons}
        onAddReason={handleAddReason}
        onGoToJournal={() => navigateToTab('diario')}
      />

      <MissionActionModal
        target={activeMissionTarget}
        onClose={() => setActiveMissionTarget(null)}
        onSubmit={handleMissionSubmit}
      />

      <PhaseUnlockModal
        phaseId={unlockedPhaseModal}
        onClose={() => setUnlockedPhaseModal(null)}
      />
    </div>
  );
}
