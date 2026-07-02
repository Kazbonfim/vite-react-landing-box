// Alterações: URL de login do app externo via VITE_APP_URL (portável entre repos)
export function getLoginUrl(): string {
  const base = (import.meta.env.VITE_APP_URL as string | undefined)?.replace(/\/$/, "") ?? "";
  return base ? `${base}/login` : "/login";
}
