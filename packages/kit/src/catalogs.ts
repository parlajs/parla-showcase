// The raw catalogs, only to tell which keys a locale has: Parla's output already filled the rest.
const catalogs: Record<string, Record<string, unknown>> = import.meta.glob(
  '../locales/*/fallbacks.json',
  { eager: true, import: 'default' },
);

/** The locale of `chain` whose catalog a key of the fallbacks page comes from. */
export const sourceOf = (key: string, chain: ReadonlyArray<string>): string =>
  chain.find((tag) => key in (catalogs[`../locales/${tag}/fallbacks.json`] ?? {})) ?? 'en';

// Why Spanish, as partial as German, gets no warning: a declared fallback leaves gaps on purpose.
export const FALLBACKS_NOTE =
  "# es declares its fallback, fallbacks: { es: ['it'] }, so only de warns";

// What `parla build` prints for the fallbacks page's namespace.
export const FALLBACKS_BUILD = `warning [missing-translation] fallbacks › de › shipping, returns, support: untranslated, using "en"`;

// What `parla check --gaps` adds: Spanish's gaps, which its declared fallback fills on purpose.
export const FALLBACKS_GAPS = `warning [missing-translation] fallbacks › es › shipping, returns, support: untranslated, using "it"`;
