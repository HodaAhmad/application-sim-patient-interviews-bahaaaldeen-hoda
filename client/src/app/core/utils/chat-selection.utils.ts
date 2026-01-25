import type { Lang, Mood } from '../models/chat-selection';

export function isLang(v: string | null): v is Lang {
  return v === 'en' || v === 'de';
}

export function isMood(v: string | null): v is Mood {
  return v === 'happy' || v === 'sad';
}
