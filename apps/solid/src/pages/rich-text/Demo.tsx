import { useParla } from '@parlajs/solid';
import type { Element } from 'solid-js';

import { richText } from '../../parla/namespaces/richText.js';

const PARLA = 'https://github.com/parlajs/parla';
const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

const link = (children: Element): Element => <a href={PARLA}>{children}</a>;
const badge = (children: Element): Element => <span class="badge">{children}</span>;
const kbd = (children: Element): Element => <kbd>{children}</kbd>;

export function RichTextDemo(): Element {
  const { t } = useParla([richText]);
  return (
    <ul class="values">
      {/* `strong`, `br` and `code` come from `createParla({ markup })`. */}
      <li>
        <code class="expr">{"t.richText.welcome({ name: 'Ada' })"}</code>
        <span class="bubble">{t.richText.welcome({ name: 'Ada' })}</span>
      </li>
      <li>
        <code class="expr">t.richText.address()</code>
        <span class="bubble">{t.richText.address()}</span>
      </li>
      <li>
        <code class="expr">{'t.richText.terms({ terms: link, privacy: link })'}</code>
        <span class="bubble">{t.richText.terms({ terms: link, privacy: link })}</span>
      </li>
      <li>
        <code class="expr">{'t.richText.nested({ link })'}</code>
        <span class="bubble">{t.richText.nested({ link })}</span>
      </li>
      <li>
        <code class="expr">{"t.richText.plan({ plan: 'Pro', date: renewal, badge })"}</code>
        <span class="bubble">{t.richText.plan({ plan: 'Pro', date: renewal, badge })}</span>
      </li>
      <li>
        <code class="expr">{'t.richText.shortcut({ kbd })'}</code>
        <span class="bubble">{t.richText.shortcut({ kbd })}</span>
      </li>
    </ul>
  );
}
