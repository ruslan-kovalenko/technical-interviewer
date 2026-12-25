export function getGoogleClientId() {
  const fromRuntime = globalThis.__RUNTIME_CONFIG__?.googleClientId;
  if (fromRuntime) {
    return fromRuntime;
  }
  return import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';
}