import { useState } from 'react';
import { Bell, Download, PlusSquare, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { BackButton } from './BackButton';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function IOSInstallGuideModal({
  open,
  onClose,
  isNonSafari = false,
}: {
  open: boolean;
  onClose: () => void;
  isNonSafari?: boolean;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Como instalar no iPhone e ativar notificações"
    >
      <div
        className="w-full sm:max-w-md surface-card rounded-t-3xl sm:rounded-3xl p-6 pb-8 relative max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-slate-500/30 mx-auto mb-4 sm:hidden" />
        <div className="flex items-center justify-between gap-2 mb-4">
          <BackButton onClick={onClose} label="Voltar" />
          <button
            onClick={onClose}
            aria-label="Fechar guia"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2.5 text-[var(--accent-gold)] text-xs font-semibold mb-2">
          <Smartphone className="w-4 h-4" />
          <span>iPhone e iPad (iOS 16.4+)</span>
        </div>

        <h3 className="font-display text-2xl font-semibold mb-2 leading-snug">
          Instale na Tela de Início
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
          No iOS, instalar o RECOMEÇO abre o aplicativo em tela cheia e libera as notificações nativas.
        </p>

        {isNonSafari && (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-200 leading-relaxed">
            Se você abriu este link pelo WhatsApp, Instagram ou outro navegador, toque em <strong>Abrir no Safari</strong> primeiro para conseguir instalar corretamente.
          </div>
        )}

        <ol className="space-y-3 mb-6">
          <li className="surface-subtle rounded-2xl p-4 flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-500/20 text-[var(--accent-gold)] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
              1
            </span>
            <div className="text-sm leading-relaxed">
              Toque no ícone <Share className="inline w-4 h-4 mx-0.5 text-[var(--accent-gold)]" />{' '}
              <strong>Compartilhar</strong> na barra inferior do Safari.
            </div>
          </li>
          <li className="surface-subtle rounded-2xl p-4 flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-500/20 text-[var(--accent-gold)] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
              2
            </span>
            <div className="text-sm leading-relaxed">
              Role a lista e escolha <PlusSquare className="inline w-4 h-4 mx-0.5 text-[var(--accent-gold)]" />{' '}
              <strong>Adicionar à Tela de Início</strong>.
            </div>
          </li>
          <li className="surface-subtle rounded-2xl p-4 flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-500/20 text-[var(--accent-gold)] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
              3
            </span>
            <div className="text-sm leading-relaxed">
              Abra o ícone <strong>RECOMEÇO</strong> na tela inicial, vá em <strong>Perfil</strong> e toque em{' '}
              <Bell className="inline w-3.5 h-3.5 mx-0.5 text-[var(--accent-gold)]" />{' '}
              <strong>Ativar notificações</strong>.
            </div>
          </li>
        </ol>

        <button
          onClick={onClose}
          className="w-full min-h-[48px] rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { isInstallable, isInstalled, isIOS, isIOSNonSafari, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        onClick={() => void install()}
        className={`inline-flex items-center justify-center gap-2 font-medium text-center leading-snug transition-colors cursor-pointer ${
          compact
            ? 'px-3 py-2 text-xs rounded-xl border border-amber-500/40 text-amber-600 dark:text-amber-300 hover:bg-amber-500/10 min-h-[40px]'
            : 'w-full px-4 py-3 text-sm rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 min-h-[46px]'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Instalar aplicativo</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 font-semibold text-center leading-snug transition-colors cursor-pointer ${
            compact
              ? 'px-3 py-2 text-xs rounded-xl border border-amber-500/40 text-amber-600 dark:text-amber-300 hover:bg-amber-500/10 min-h-[40px]'
              : 'w-full px-4 py-3 text-sm rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 min-h-[46px]'
          }`}
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>Instalar no iPhone e ativar alertas</span>
        </button>

        <IOSInstallGuideModal
          open={showIOSGuide}
          onClose={() => setShowIOSGuide(false)}
          isNonSafari={isIOSNonSafari}
        />
      </>
    );
  }

  return null;
}

const IOS_BANNER_DISMISSED_KEY = 'recomeco_ios_banner_dismissed';

export function IOSInstallPromptBanner() {
  const { isIOS, isInstalled, isIOSNonSafari } = usePWAInstall();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(IOS_BANNER_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [showGuide, setShowGuide] = useState(false);

  if (!isIOS || isInstalled || dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(IOS_BANNER_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      <div className="mb-4 surface-card rounded-2xl p-3.5 sm:p-4 border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => setShowGuide(true)}
          className="flex items-start sm:items-center gap-3 text-left min-w-0 flex-1 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Share className="w-4 h-4 text-[var(--accent-gold)]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--text-primary)] leading-snug break-words">
              Instale o RECOMEÇO no seu iPhone
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] leading-snug break-words mt-0.5">
              Tela cheia e notificações diárias no iOS 16.4+
            </p>
          </div>
        </button>

        <div className="flex items-center justify-end gap-1.5 shrink-0">
          <button
            onClick={() => setShowGuide(true)}
            className="min-h-[36px] px-3 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold cursor-pointer"
          >
            Ver passos
          </button>
          <button
            onClick={handleDismiss}
            aria-label="Ocultar aviso"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <IOSInstallGuideModal
        open={showGuide}
        onClose={() => setShowGuide(false)}
        isNonSafari={isIOSNonSafari}
      />
    </>
  );
}

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold shadow-lg text-center leading-snug">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Modo offline — dados em cache ativos</span>
    </div>
  );
}
