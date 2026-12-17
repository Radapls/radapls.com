import { DEFAULT_LOCALE_SETTING, LOCALES_SETTING } from '../locales';
import en from './locales/en.json';
import es from './locales/es.json';
import ptBr from './locales/pt-br.json';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { flatten } from './flatten';

/**
 * User-defined locales list
 * @constant @readonly
 */
export const LOCALES = LOCALES_SETTING as Record<string, LocaleConfig>;
type LocaleConfig = {
	readonly label: string;
	readonly lang?: string;
	readonly dir?: 'ltr' | 'rtl';
};

/**
 * Type for the language code
 * @example
 * "en" | "ja" | ...
 */
export type Lang = keyof typeof LOCALES;

/**
 * Default locale code
 * @constant @readonly
 */
export const DEFAULT_LOCALE = DEFAULT_LOCALE_SETTING as Lang;

/**
 * Type for the multilingual object
 * @example
 * { en: "Hello", es: "こんにちは", ... }
 */
export type Multilingual = { [key in Lang]?: string };

/**
 * Helper to get the translation function
 * @param - The current language
 * @returns - The translation function
 */
export const tables: Record<string, Record<string, string>> = {
	en: flatten(en),
	es: flatten(es),
	'pt-br': flatten(ptBr),
};

export function useTranslations(lang: Lang) {
	return function t(multilingual: Multilingual | string): string {
		if (typeof multilingual === 'string') {
			// ponytail: key lookup falls back to the key itself so missing strings fail visibly
			return tables[lang]?.[multilingual] ?? tables[DEFAULT_LOCALE]?.[multilingual] ?? multilingual;
		}
		return multilingual[lang] || multilingual[DEFAULT_LOCALE] || '';
	};
}

/**
 * Helper to get corresponding path list for all locales
 * @param url - The current URL object
 * @returns - The list of locale paths
 */
export function getLocalePaths(url: URL): LocalePath[] {
	return Object.keys(LOCALES).map((lang) => {
		return {
			lang: lang as Lang,
			path: getRelativeLocaleUrl(lang, url.pathname.replace(/^\/[a-zA-Z-]+/, '')),
		};
	});
}
type LocalePath = {
	lang: Lang;
	path: string;
};

/**
 * Helper to get locale parms for Astro's `getStaticPaths` function
 * @returns - The list of locale params
 * @see https://docs.astro.build/en/guides/routing/#dynamic-routes
 */
export const localeParams = Object.keys(LOCALES).map((lang) => ({
	params: { lang },
}));
