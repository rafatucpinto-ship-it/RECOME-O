import type { Timestamp } from 'firebase/firestore';

export type NavTab = 'inicio' | 'missoes' | 'evolucao' | 'diario' | 'perfil';

export type AvatarPreset = 'aurora' | 'horizon' | 'lotus' | 'moon' | 'compass' | 'phoenix' | 'photo';
export type ThemeMode = 'dark' | 'light';
export type NotificationFrequency = 'daily' | 'intensive' | 'gentle';
export type MissionFeeling = 'paz' | 'forte' | 'aliviado' | 'saudade' | 'ansioso' | 'orgulhoso';
export type ReasonCategory = 'dignidade' | 'paz' | 'futuro' | 'autoestima' | 'verdade';
export type MissionDifficulty = 'essencial' | 'moderada' | 'desafiadora';

export interface UserProfile {
  userId: string;
  displayName: string;
  avatarPreset: AvatarPreset;
  photoURL?: string;
  xp: number;
  noContactStreak: number;
  bestStreak: number;
  missionStreak: number;
  unlockedPhase: number;
  currentDayNumber: number;
  lastMissionDate?: string;
  lastNoContactDate?: string;
  completedMissionsCount: number;
  theme: ThemeMode;
  journeyStartDate: string;
  notificationsEnabled: boolean;
  notificationTimes: string[];
  notificationFrequency: NotificationFrequency;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface MissionLog {
  id: string;
  ownerId: string;
  missionId: string;
  phaseId: number;
  dayNumber: number;
  dateKey: string;
  title: string;
  status: 'completed' | 'relapsed';
  xpAwarded: number;
  reflection: string;
  feeling: MissionFeeling;
  createdAt?: Timestamp;
}

export interface JournalEntry {
  id: string;
  ownerId: string;
  dateKey: string;
  moodScore: number;
  moodLabel: string;
  wantedContact: boolean;
  controlledImpulse: boolean;
  selfCareAction: string;
  biggestVictory: string;
  notes: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface MoveOnReason {
  id: string;
  ownerId: string;
  text: string;
  category: ReasonCategory;
  createdAt?: Timestamp;
}

export interface FarewellLetter {
  id: string;
  ownerId: string;
  title: string;
  content: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PhaseDefinition {
  id: number;
  numberLabel: string;
  title: string;
  objective: string;
  description: string;
  minDaysCompleted: number;
  minMissionsCompleted: number;
  unlockMessage: string;
  missions: PhaseMission[];
}

export interface PhaseMission {
  id: string;
  phaseId: number;
  title: string;
  description: string;
  difficulty: MissionDifficulty;
  xp: number;
  deadlineLabel: string;
  isNoContactCore?: boolean;
  actionType?: 'standard' | 'reasons' | 'letter' | 'breathing';
}

export interface DailyMissionTemplate {
  day: number;
  phaseId: number;
  title: string;
  description: string;
  difficulty: MissionDifficulty;
  xp: number;
  isNoContactCore: boolean;
}

export interface LevelDefinition {
  level: number;
  name: string;
  minXp: number;
  maxXp: number;
  description: string;
  encouragement: string;
}

export interface MedalDefinition {
  id: string;
  daysRequired: number;
  title: string;
  subtitle: string;
  message: string;
  imagePath?: string;
  svgVariant?: 'days3' | 'days15' | 'days60';
}

export interface DailyTip {
  id: number;
  topic: string;
  title: string;
  body: string;
  practice: string;
}
