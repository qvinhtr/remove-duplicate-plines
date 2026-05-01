import en from './en.json';
import vi from './vi.json';

export type Dictionary = typeof en;

const dictionaries = {
  en,
  vi,
};

export const getDictionary = (locale: keyof typeof dictionaries): Dictionary => dictionaries[locale];
