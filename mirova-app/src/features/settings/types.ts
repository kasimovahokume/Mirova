export interface ProfileSettings {
  fullName: string;
  email: string;
  role: string;
  city: string;
}

export interface NotificationPreferences {
  interviewReminders: boolean;
  weeklyDigest: boolean;
  followUpNudges: boolean;
}

export interface AppearanceSettings {
  theme: "light" | "dark" | "system";
  reducedMotion: boolean;
}
