import { createStore } from './store.ts';

type Theme = 'auto' | 'dark' | 'light';

/** Starlight's key: the docs share the showcase's origin, so the two share one setting. */
const THEME_KEY = 'starlight-theme';

/** As the docs' select lists them. */
export const themes = [
  ['dark', 'Dark'],
  ['light', 'Light'],
  ['auto', 'Auto'],
] as const;

const parse = (value: unknown): Theme => (value === 'dark' || value === 'light' ? value : 'auto');

function stored(): Theme {
  try {
    return parse(localStorage.getItem(THEME_KEY));
  } catch {
    // Storage blocked: the system's theme
    return 'auto';
  }
}

const systemLight = matchMedia('(prefers-color-scheme: light)');

/** The reader's choice; `data-theme` on the root says what it shows. */
export const theme = createStore<Theme>(stored());

function apply(): void {
  const system = systemLight.matches ? 'light' : 'dark';
  const choice = theme.get();
  document.documentElement.dataset.theme = choice === 'auto' ? system : choice;
}

/** Stores a select's value where the docs read it, and applies it. */
export function setTheme(value: string): void {
  const next = parse(value);
  try {
    localStorage.setItem(THEME_KEY, next === 'auto' ? '' : next);
  } catch {
    // Storage blocked: this page alone follows it
  }
  theme.set(next);
}

theme.subscribe(apply);
systemLight.addEventListener('change', apply);
// A switch in the docs, open in another tab
addEventListener('storage', ({ key }) => {
  if (key === THEME_KEY) {
    theme.set(stored());
  }
});
