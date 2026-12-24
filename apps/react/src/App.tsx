import { useParla } from '@parlajs/react';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { lab } from '@showcase/kit/lab.ts';
import { adapterHref, header, homeHref, indexHref, language } from '@showcase/kit/links.ts';
import { switchLocale } from '@showcase/kit/locale.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { setTheme, theme, themes } from '@showcase/kit/theme.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@showcase/ui/react';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { LabBar } from './lab/LabBar.js';
import { parla } from './parla.js';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';
import { useStore } from './useStore.js';

const { name } = adapters.react;

export function App(): ReactNode {
  const { t } = useParla([shell, common]);
  const { id, page, pending } = useStore(router, (state) => state);
  const { Page } = page;
  const switching = useStore(lab, (state) => state.switching);
  const themeChoice = useStore(theme, (state) => state);
  const labels: Record<PageId, string> = {
    home: t.shell.nav.home(),
    plurals: t.shell.nav.plurals(),
    select: t.shell.nav.select(),
    formatting: t.shell.nav.formatting(),
    richText: t.shell.nav.richText(),
    lazy: t.shell.nav.lazy(),
    fallbacks: t.shell.nav.fallbacks(),
    components: t.shell.nav.components(),
    sharedPackage: t.shell.nav.sharedPackage(),
    typeErrors: t.shell.nav.typeErrors(),
  };
  const title = `${t.common.app.title()} · ${name}`;

  useEffect(() => {
    document.title = id === 'home' ? title : `${labels[id]} · ${title}`;
  });

  return (
    <div className="app">
      <header className="site-bar">
        <a className="logo" href={homeHref}>
          <img
            className="on-light"
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="Parla"
            width={362}
            height={126}
          />
          <img
            className="on-dark"
            src={`${import.meta.env.BASE_URL}logo-dark.svg`}
            alt="Parla"
            width={362}
            height={126}
          />
        </a>
        <nav className="site-links" aria-label="Parla">
          {header.sections.map(({ label, href, current }) => (
            <a
              key={label}
              href={href}
              aria-current={current ? 'true' : undefined}
              data-label={label}>
              {label}
            </a>
          ))}
        </nav>
        <div className="site-language">
          <button
            type="button"
            popoverTarget="site-language"
            aria-label={`Programming language: ${language?.label}`}
            data-language={language?.label.toLowerCase()}>
            <span>{language?.label}</span>
          </button>
          <ul id="site-language" popover="auto">
            {header.languages.map(({ label, href, current }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-current={current ? 'true' : undefined}
                  data-language={label.toLowerCase()}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a className="site-github" href={header.repo} aria-label="GitHub" />
        <span className="theme-select">
          <select
            aria-label="Theme"
            value={themeChoice}
            onChange={({ target }) => {
              setTheme(target.value);
            }}>
            {themes.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </span>
      </header>
      <LabBar>
        <div className="picker adapters">
          <button
            type="button"
            popoverTarget="adapters"
            aria-label={`${name}, ${t.shell.adapters()}`}>
            {name}
          </button>
          <ul id="adapters" popover="auto">
            {adapterIds.map((adapter) => (
              <li key={adapter}>
                <a
                  href={adapterHref(adapter, id)}
                  data-framework={adapter}
                  aria-current={adapter === 'react' ? 'page' : undefined}>
                  {adapters[adapter].name}
                </a>
              </li>
            ))}
            <li>
              <a href={indexHref}>{t.shell.index()}</a>
            </li>
          </ul>
        </div>
        <LocaleSwitcher
          pending={switching}
          onSelect={(locale) => {
            void switchLocale(parla, locale);
          }}
        />
      </LabBar>
      <div className="layout">
        <nav className="nav" aria-label={t.shell.nav.label()}>
          <ul>
            {pageIds.map((route) => (
              <li key={route}>
                <a
                  href={pageHref(route)}
                  data-page={route}
                  aria-current={route === id ? 'page' : undefined}
                  aria-busy={route === pending}>
                  {labels[route]}
                  {route === pending && (
                    <span className="spinner" role="status" aria-label={t.common.loading()} />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="main" aria-busy={pending !== null}>
          <Page />
        </main>
      </div>
      <Footer />
    </div>
  );
}
