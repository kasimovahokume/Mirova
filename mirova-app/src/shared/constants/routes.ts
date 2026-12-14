export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  onboarding: "/onboarding",
  board: "/board",
  calendar: "/calendar",
  stats: "/stats",
  settings: "/settings",
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Header titles for the routes that live inside the app shell. */
export const PAGE_TITLES: Record<string, string> = {
  [ROUTES.board]: "İş lövhəsi",
  [ROUTES.calendar]: "Təqvim",
  [ROUTES.stats]: "Statistika",
  [ROUTES.settings]: "Parametrlər",
};
