import type { ChatSelection, Lang, Mood } from '../../core/models/chat-selection';

export const LANG_LABEL: Record<Lang, string> = {
  en: 'English',
  de: 'German',
};

export const MOOD_LABEL: Record<Mood, string> = {
  happy: 'happy',
  sad: 'sad',
};

export const TILES: ChatSelection[] = [
  { lang: 'en', mood: 'happy' },
  { lang: 'en', mood: 'sad' },
  { lang: 'de', mood: 'happy' },
  { lang: 'de', mood: 'sad' },
];
