import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getTodayKey, getYesterdayKey, PHASES } from '../data/journeyData';
import type {
  AvatarPreset,
  FarewellLetter,
  JournalEntry,
  MissionFeeling,
  MissionLog,
  MoveOnReason,
  NotificationFrequency,
  ReasonCategory,
  ThemeMode,
  UserProfile,
} from '../types/app';
import { db, handleFirestoreError, OperationType } from './firebase';

function clampString(val: string, max: number): string {
  return val.trim().slice(0, max);
}

function sanitizeId(val: string, max: number): string {
  return val.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, max) || 'item';
}

export async function getOrCreateUserProfile(
  uid: string,
  displayName: string,
  photoURL?: string
): Promise<UserProfile> {
  const path = `users/${uid}`;
  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const today = getTodayKey();
    const safeName = clampString(displayName || 'Viajante', 80) || 'Viajante';
    const initial: Omit<UserProfile, 'createdAt' | 'updatedAt'> & {
      createdAt: ReturnType<typeof serverTimestamp>;
      updatedAt: ReturnType<typeof serverTimestamp>;
    } = {
      userId: uid,
      displayName: safeName,
      avatarPreset: photoURL ? 'photo' : 'aurora',
      ...(photoURL ? { photoURL: photoURL.slice(0, 500) } : {}),
      xp: 0,
      noContactStreak: 0,
      bestStreak: 0,
      missionStreak: 0,
      unlockedPhase: 1,
      currentDayNumber: 1,
      lastMissionDate: '',
      lastNoContactDate: '',
      completedMissionsCount: 0,
      theme: 'dark',
      journeyStartDate: today,
      notificationsEnabled: false,
      notificationTimes: ['08:00', '12:00', '18:00', '21:00'],
      notificationFrequency: 'daily',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, initial);
    const createdSnap = await getDoc(ref);
    return createdSnap.data() as UserProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfilePreferences(
  uid: string,
  updates: {
    displayName?: string;
    avatarPreset?: AvatarPreset;
    theme?: ThemeMode;
    notificationsEnabled?: boolean;
    notificationTimes?: string[];
    notificationFrequency?: NotificationFrequency;
  }
): Promise<void> {
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (updates.displayName !== undefined) {
    payload.displayName = clampString(updates.displayName || 'Viajante', 80) || 'Viajante';
  }
  if (updates.avatarPreset !== undefined) {
    payload.avatarPreset = updates.avatarPreset;
  }
  if (updates.theme !== undefined) {
    payload.theme = updates.theme;
  }
  if (updates.notificationsEnabled !== undefined) {
    payload.notificationsEnabled = updates.notificationsEnabled;
  }
  if (updates.notificationTimes !== undefined) {
    payload.notificationTimes = updates.notificationTimes.slice(0, 6).map((t) => t.slice(0, 5));
  }
  if (updates.notificationFrequency !== undefined) {
    payload.notificationFrequency = updates.notificationFrequency;
  }

  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserMissionLogs(uid: string): Promise<MissionLog[]> {
  const path = `users/${uid}/missionLogs`;
  try {
    const q = query(
      collection(db, 'users', uid, 'missionLogs'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(120)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MissionLog, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface RecordMissionParams {
  uid: string;
  profile: UserProfile;
  missionId: string;
  phaseId: number;
  title: string;
  status: 'completed' | 'relapsed';
  xpAwarded: number;
  reflection: string;
  feeling: MissionFeeling;
  isNoContactCore?: boolean;
}

export async function recordMissionLog(params: RecordMissionParams): Promise<{
  newProfileFields: Partial<UserProfile>;
  unlockedNewPhase: number | null;
  newLog: MissionLog;
}> {
  const { uid, profile, missionId, phaseId, title, status, xpAwarded, reflection, feeling, isNoContactCore } = params;
  const dateKey = getTodayKey();
  const yesterdayKey = getYesterdayKey();
  const logPath = `users/${uid}/missionLogs`;

  const safeMissionId = sanitizeId(missionId, 80);
  const safeXp = status === 'completed' ? Math.max(0, Math.min(500, Math.round(xpAwarded))) : 0;
  const safeTitle = clampString(title, 160) || 'Missão diária';
  const safeReflection = clampString(reflection, 1000);

  let createdLogId = '';
  try {
    const docRef = await addDoc(collection(db, 'users', uid, 'missionLogs'), {
      ownerId: uid,
      missionId: safeMissionId,
      phaseId: Math.max(1, Math.min(7, phaseId)),
      dayNumber: Math.max(1, Math.min(365, profile.currentDayNumber)),
      dateKey,
      title: safeTitle,
      status,
      xpAwarded: safeXp,
      reflection: safeReflection,
      feeling,
      createdAt: serverTimestamp(),
    });
    createdLogId = docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, logPath);
  }

  let nextXp = profile.xp;
  let nextCompleted = profile.completedMissionsCount;
  let nextMissionStreak = profile.missionStreak;
  let nextNoContactStreak = profile.noContactStreak;
  let nextBestStreak = profile.bestStreak;
  let nextLastMissionDate = profile.lastMissionDate || '';
  let nextLastNoContactDate = profile.lastNoContactDate || '';
  let nextDayNumber = profile.currentDayNumber;
  let nextUnlockedPhase = profile.unlockedPhase;
  let unlockedNewPhase: number | null = null;

  if (status === 'completed') {
    nextXp = Math.min(1000000, profile.xp + safeXp);
    nextCompleted = Math.min(10000, profile.completedMissionsCount + 1);

    if (profile.lastMissionDate !== dateKey) {
      nextMissionStreak =
        profile.lastMissionDate === yesterdayKey ? profile.missionStreak + 1 : Math.max(1, profile.missionStreak === 0 ? 1 : 1);
      nextLastMissionDate = dateKey;
      if (profile.lastMissionDate) {
        nextDayNumber = Math.min(365, profile.currentDayNumber + 1);
      }
    }

    if (isNoContactCore && profile.lastNoContactDate !== dateKey) {
      nextNoContactStreak =
        profile.lastNoContactDate === yesterdayKey ? profile.noContactStreak + 1 : 1;
      nextLastNoContactDate = dateKey;
      nextBestStreak = Math.max(profile.bestStreak, nextNoContactStreak);
    }

    for (const phase of PHASES) {
      if (phase.id > nextUnlockedPhase && nextCompleted >= phase.minMissionsCompleted) {
        nextUnlockedPhase = phase.id;
        unlockedNewPhase = phase.id;
      }
    }
  } else {
    // Relapse is compassionate: resets only noContactStreak, never XP, completed count, medals or unlocked phases!
    if (isNoContactCore) {
      nextNoContactStreak = 0;
      nextLastNoContactDate = '';
    }
  }

  const updateFields = {
    xp: nextXp,
    completedMissionsCount: nextCompleted,
    missionStreak: nextMissionStreak,
    noContactStreak: nextNoContactStreak,
    bestStreak: nextBestStreak,
    lastMissionDate: nextLastMissionDate,
    lastNoContactDate: nextLastNoContactDate,
    currentDayNumber: nextDayNumber,
    unlockedPhase: nextUnlockedPhase,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'users', uid), updateFields);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }

  return {
    newProfileFields: {
      xp: nextXp,
      completedMissionsCount: nextCompleted,
      missionStreak: nextMissionStreak,
      noContactStreak: nextNoContactStreak,
      bestStreak: nextBestStreak,
      lastMissionDate: nextLastMissionDate,
      lastNoContactDate: nextLastNoContactDate,
      currentDayNumber: nextDayNumber,
      unlockedPhase: nextUnlockedPhase,
    },
    unlockedNewPhase,
    newLog: {
      id: createdLogId,
      ownerId: uid,
      missionId: safeMissionId,
      phaseId,
      dayNumber: profile.currentDayNumber,
      dateKey,
      title: safeTitle,
      status,
      xpAwarded: safeXp,
      reflection: safeReflection,
      feeling,
    },
  };
}

export async function fetchJournalEntries(uid: string): Promise<JournalEntry[]> {
  const path = `users/${uid}/journalEntries`;
  try {
    const q = query(
      collection(db, 'users', uid, 'journalEntries'),
      where('ownerId', '==', uid),
      orderBy('dateKey', 'desc'),
      limit(90)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JournalEntry, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveJournalEntry(
  uid: string,
  entry: {
    id?: string;
    dateKey: string;
    moodScore: number;
    moodLabel: string;
    wantedContact: boolean;
    controlledImpulse: boolean;
    selfCareAction: string;
    biggestVictory: string;
    notes: string;
  }
): Promise<JournalEntry> {
  const path = `users/${uid}/journalEntries`;
  const clean = {
    dateKey: entry.dateKey.slice(0, 10),
    moodScore: Math.max(1, Math.min(5, Math.round(entry.moodScore))),
    moodLabel: clampString(entry.moodLabel, 40) || 'Reflexivo',
    wantedContact: Boolean(entry.wantedContact),
    controlledImpulse: Boolean(entry.controlledImpulse),
    selfCareAction: clampString(entry.selfCareAction, 800),
    biggestVictory: clampString(entry.biggestVictory, 800),
    notes: clampString(entry.notes, 2000),
  };

  try {
    if (entry.id) {
      await updateDoc(doc(db, 'users', uid, 'journalEntries', entry.id), {
        ...clean,
        updatedAt: serverTimestamp(),
      });
      return {
        id: entry.id,
        ownerId: uid,
        ...clean,
      };
    }

    const docRef = await addDoc(collection(db, 'users', uid, 'journalEntries'), {
      ownerId: uid,
      ...clean,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: docRef.id,
      ownerId: uid,
      ...clean,
    };
  } catch (error) {
    handleFirestoreError(error, entry.id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchReasons(uid: string): Promise<MoveOnReason[]> {
  const path = `users/${uid}/reasons`;
  try {
    const q = query(
      collection(db, 'users', uid, 'reasons'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MoveOnReason, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addReason(
  uid: string,
  text: string,
  category: ReasonCategory
): Promise<MoveOnReason> {
  const path = `users/${uid}/reasons`;
  const cleanText = clampString(text, 300);
  try {
    const docRef = await addDoc(collection(db, 'users', uid, 'reasons'), {
      ownerId: uid,
      text: cleanText,
      category,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ownerId: uid, text: cleanText, category };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeReason(uid: string, reasonId: string): Promise<void> {
  const path = `users/${uid}/reasons/${reasonId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'reasons', reasonId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchLetters(uid: string): Promise<FarewellLetter[]> {
  const path = `users/${uid}/letters`;
  try {
    const q = query(
      collection(db, 'users', uid, 'letters'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FarewellLetter, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveLetter(
  uid: string,
  title: string,
  content: string
): Promise<FarewellLetter> {
  const path = `users/${uid}/letters`;
  const cleanTitle = clampString(title || 'Carta de despedida', 120);
  const cleanContent = clampString(content, 5000);
  try {
    const docRef = await addDoc(collection(db, 'users', uid, 'letters'), {
      ownerId: uid,
      title: cleanTitle,
      content: cleanContent,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ownerId: uid, title: cleanTitle, content: cleanContent };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteLetter(uid: string, letterId: string): Promise<void> {
  const path = `users/${uid}/letters/${letterId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'letters', letterId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
