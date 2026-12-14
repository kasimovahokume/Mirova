export interface CurrentUser {
  name: string;
  role: string;
  email: string;
  /** Weekly application goal, used by the sidebar progress. */
  weeklyGoal: number;
  weeklyProgress: number;
}

export const CURRENT_USER: CurrentUser = {
  name: "Aysel Quliyeva",
  role: "Məhsul dizayneri",
  email: "aysel@mirova.app",
  weeklyGoal: 5,
  weeklyProgress: 3,
};
