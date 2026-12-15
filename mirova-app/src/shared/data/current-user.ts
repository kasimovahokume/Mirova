export interface CurrentUser {
  name: string;
  role: string;
  email: string;
  /** Skills shown as chips in the settings profile editor. */
  skills: string[];
  /** Weekly application goal, used by the sidebar progress. */
  weeklyGoal: number;
  weeklyProgress: number;
}

export const CURRENT_USER: CurrentUser = {
  name: "Aysel Quliyeva",
  role: "Frontend tərtibatçı",
  email: "aysel@mirova.app",
  skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git", "REST API"],
  weeklyGoal: 5,
  weeklyProgress: 3,
};
