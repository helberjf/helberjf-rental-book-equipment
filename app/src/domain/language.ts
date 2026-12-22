import { pt } from './translations.ts';

export type Language = 'pt-BR' | 'en';

let language = (typeof localStorage === 'undefined' ? 'pt-BR' : localStorage.getItem('rental-book-language') || 'pt-BR') as Language;
if (typeof document !== 'undefined') document.documentElement.lang = language === 'en' ? 'en-GB' : 'pt-BR';
export const getLanguage = (): Language => language;
export const getLocale = () => language === 'en' ? 'en-GB' : 'pt-BR';
export function setLanguage(value: string) {
  language = value === 'en' ? 'en' : 'pt-BR';
  localStorage.setItem('rental-book-language', language);
  document.documentElement.lang = getLocale();
  window.dispatchEvent(new Event('rental-language'));
}
export const t = (text: string) => language === 'en' ? text : pt[text] ?? text;
