import { DEFAULT_NOTIFICATION_SLOTS } from '../data/journeyData';
import { detectIOSDevice, detectStandalone } from '../hooks/usePWAInstall';

export function isNotificationSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'Notification' in window;
}

export function requiresIOSInstallForNotifications(): boolean {
  if (typeof window === 'undefined') return false;
  return detectIOSDevice() && !detectStandalone();
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' | 'ios-install-required' {
  if (requiresIOSInstallForNotifications()) return 'ios-install-required';
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<
  NotificationPermission | 'unsupported' | 'ios-install-required'
> {
  if (requiresIOSInstallForNotifications()) return 'ios-install-required';
  if (!isNotificationSupported()) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export async function showLocalNotification(title: string, body: string): Promise<boolean> {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return false;

  const options: NotificationOptions = {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: `recomeco-${title}`,
    data: { url: '/' },
  };

  // On iOS 16.4+ PWAs, notifications MUST be dispatched through ServiceWorkerRegistration.showNotification
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.ready;
      if (registration && 'showNotification' in registration) {
        await registration.showNotification(title, options);
        return true;
      }
    } catch {
      // Fallback below
    }
  }

  try {
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

export function getReminderMessageForTime(time: string): string {
  const found = DEFAULT_NOTIFICATION_SLOTS.find((slot) => slot.time === time);
  if (found) return found.message;
  const hour = Number(time.split(':')[0] ?? 9);
  if (hour < 12) return 'Bom dia! Hoje você tem mais uma oportunidade de escolher a si mesmo.';
  if (hour < 17) return 'Não mande aquela mensagem por impulso. Respire. Você está construindo uma nova versão de si.';
  if (hour < 20) return 'Como está sua evolução hoje? Ainda temos missões para cumprir.';
  return 'Antes de dormir, lembre-se: sentir saudade não significa que você precisa voltar.';
}

function formatICalLocalDateTime(date: Date, time: string): string {
  const [hhStr = '08', mmStr = '00'] = time.split(':');
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}T${hhStr.padStart(2, '0')}${mmStr.padStart(2, '0')}00`;
}

function escapeICalText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
}

export function downloadIOSCalendarReminders(times: string[], daysCount = 90): void {
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}T${String(now.getUTCHours()).padStart(2, '0')}${String(now.getUTCMinutes()).padStart(2, '0')}00Z`;
  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://recomeco.app';

  const events = times.map((time, idx) => {
    const start = formatICalLocalDateTime(now, time);
    const [hh = 8, mm = 0] = time.split(':').map(Number);
    const endDate = new Date(now);
    endDate.setHours(hh, mm + 10, 0, 0);
    const end = `${endDate.getFullYear()}${String(endDate.getMonth() + 1).padStart(2, '0')}${String(endDate.getDate()).padStart(2, '0')}T${String(endDate.getHours()).padStart(2, '0')}${String(endDate.getMinutes()).padStart(2, '0')}00`;
    const message = getReminderMessageForTime(time);

    return [
      'BEGIN:VEVENT',
      `UID:recomeco-${idx}-${time.replace(':', '')}@recomeco.app`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `RRULE:FREQ=DAILY;COUNT=${daysCount}`,
      `SUMMARY:${escapeICalText('RECOMEÇO · Lembrete diário')}`,
      `DESCRIPTION:${escapeICalText(`${message}\nAbrir app: ${appUrl}`)}`,
      `URL:${appUrl}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeICalText(message)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RECOMECO//Liberdade Emocional//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'recomeco-lembretes-ios.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
