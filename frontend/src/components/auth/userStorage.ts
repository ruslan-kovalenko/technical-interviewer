export type StoredUser = {
  email: string;
  name: string;
};

const USER_STORAGE_KEY = 'tech-interviewer-user';

function isStoredUser(value: unknown): value is StoredUser {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as StoredUser).email === 'string' &&
    typeof (value as StoredUser).name === 'string'
  );
}

export function loadStoredUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);

    if (!raw) return null;

    const user: unknown = JSON.parse(raw);

    if (!isStoredUser(user)) return null;

    return { email: user.email, name: user.name };
  } catch {
    return null;
  }
}

export function saveStoredUser(user: StoredUser): void {
  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify({ email: user.email, name: user.name }),
  );
}

export function clearStoredUser(): void {
  localStorage.removeItem(USER_STORAGE_KEY);
}
