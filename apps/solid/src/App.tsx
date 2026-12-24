import { useParla } from '@parlajs/solid';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { lab } from '@showcase/kit/lab.ts';
import { adapterHref, header, homeHref, indexHref, language } from '@showcase/kit/links.ts';
import { switchLocale } from '@showcase/kit/locale.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { setTheme, theme, themes } from '@showcase/kit/theme.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@showcase/ui/solid';
import { dynamic } from '@solidjs/web';
import { createEffect, createMemo, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { fromStore } from './fromStore.js';
import { LabBar } from './lab/LabBar.jsx';
import { parla } from './parla.jsx';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';

const { name } = adapters.solid;

export function App(): Element {
  const { t } = useParla([shell, common]);
  const route = fromStore(router);
  const state = fromStore(lab);
  const themeChoice = fromStore(theme);
  const Page = dynamic(createMemo(() => route().page.Page));
  const labels = createMemo<Record<PageId, string>>(() => ({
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
  }));
  const title = (): string => `${t.common.app.title()} · ${name}`;

  createEffect(
    () => (route().id === 'home' ? title() : `${labels()[route().id]} · ${title()}`),
    (text) => {
      document.title = text;
    },
  );

  return (
    <div class="app">
      <header class="site-bar">
        <a class="logo" href={homeHref}>
          <img
            class="on-light"
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="Parla"
            width={362}
            height={126}
          />
          <img
            class="on-dark"
            src={`${import.meta.env.BASE_URL}logo-dark.svg`}
            alt="Parla"
            width={362}
            height={126}
          />
        </a>
        <nav class="site-links" aria-label="Parla">
          <For each={header.sections}>
            {(link) => (
              <a
                href={link.href}
                aria-current={link.current ? 'true' : undefined}
                data-label={link.label}>
                {link.label}
              </a>
            )}
          </For>
        </nav>
        <div class="site-language">
          <button
            type="button"
            popovertarget="site-language"
            aria-label={`Programming language: ${language?.label}`}
            data-language={language?.label.toLowerCase()}>
            <span>{language?.label}</span>
          </button>
          <ul id="site-language" popover="auto">
            <For each={header.languages}>
              {(link) => (
                <li>
                  <a
                    href={link.href}
                    aria-current={link.current ? 'true' : undefined}
                    data-language={link.label.toLowerCase()}>
                    {link.label}
                  </a>
                </li>
              )}
            </For>
          </ul>
        </div>
        <a class="site-github" href={header.repo} aria-label="GitHub" />
        <span class="theme-select">
          <select
            aria-label="Theme"
            value={themeChoice()}
            onChange={({ currentTarget }) => {
              setTheme(currentTarget.value);
            }}>
            <For each={themes}>{([value, label]) => <option value={value}>{label}</option>}</For>
          </select>
        </span>
      </header>
      <LabBar>
        <div class="picker adapters">
          <button
            type="button"
            popovertarget="adapters"
            aria-label={`${name}, ${t.shell.adapters()}`}>
            {name}
          </button>
          <ul id="adapters" popover="auto">
            <For each={adapterIds}>
              {(adapter) => (
                <li>
                  <a
                    href={adapterHref(adapter, route().id)}

                    data-framework={adapter}

                    aria-current={adapter === 'solid' ? 'page' : undefined}>
                    {adapters[adapter].name}
                  </a>
                </li>
              )}
            </For>
            <li>
              <a href={indexHref}>{t.shell.index()}</a>
            </li>
          </ul>
        </div>
        <LocaleSwitcher
          pending={state().switching}
          onSelect={(locale) => {
            void switchLocale(parla, locale);
          }}
        />
      </LabBar>
      <div class="layout">
        <nav class="nav" aria-label={t.shell.nav.label()}>
          <ul>
            <For each={pageIds}>
              {(id) => (
                <li>
                  <a
                    href={pageHref(id)}
                    data-page={id}
                    aria-current={id === route().id ? 'page' : undefined}
                    aria-busy={id === route().pending ? 'true' : 'false'}>
                    {labels()[id]}
                    <Show when={id === route().pending}>
                      <span class="spinner" role="status" aria-label={t.common.loading()} />
                    </Show>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </nav>
        <main class="main" aria-busy={route().pending === null ? 'false' : 'true'}>
          <Page />
        </main>
      </div>
      <Footer />
    </div>
  );
}
