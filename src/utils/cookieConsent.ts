export type CookieCategory = "necessary" | "preferences" | "analytics" | "marketing";

export type CookieChoices = Record<CookieCategory, boolean>;

export type SavedCookieChoices = CookieChoices & {
  version: 1;
  savedAt: string;
};

export const defaultCookieChoices: CookieChoices = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

export const COOKIE_SETTINGS_EVENT = "v64:open-cookie-settings";
export const COOKIE_CONSENT_EVENT = "v64:cookie-consent";

const STORAGE_KEY = "v64-cookie-choices-v1";
const COOKIE_NAME = "v64_cookie_consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function normaliseChoices(value: Partial<SavedCookieChoices> | null | undefined): SavedCookieChoices {
  return {
    necessary: true,
    preferences: Boolean(value?.preferences),
    analytics: Boolean(value?.analytics),
    marketing: Boolean(value?.marketing),
    version: 1,
    savedAt: typeof value?.savedAt === "string" ? value.savedAt : new Date().toISOString(),
  };
}

function parseRawChoices(raw: string | null): SavedCookieChoices | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedCookieChoices>;
    if (!parsed || typeof parsed !== "object") return null;
    return normaliseChoices(parsed);
  } catch {
    return null;
  }
}

function readCookieValue(): string | null {
  const prefix = `${COOKIE_NAME}=`;
  const entry = document.cookie.split("; ").find((item) => item.startsWith(prefix));
  if (!entry) return null;
  return decodeURIComponent(entry.slice(prefix.length));
}

export function readCookieChoices(): SavedCookieChoices | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = parseRawChoices(window.localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    
  }

  try {
    return parseRawChoices(readCookieValue());
  } catch {
    return null;
  }
}

export function saveCookieChoices(choices: CookieChoices): SavedCookieChoices {
  const record = normaliseChoices(choices);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    
  }

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(record))}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: record }));
  return record;
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
