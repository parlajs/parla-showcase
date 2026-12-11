import { useParla } from '@parlajs/react';
import type { ReactNode } from 'react';

import { richText } from '../../parla/namespaces/richText.js';

const PARLA = 'https://github.com/parlajs/parla';
const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

const link = (children: ReactNode): ReactNode => <a href={PARLA}>{children}</a>;
const badge = (children: ReactNode): ReactNode => <span className="badge">{children}</span>;
const kbd = (children: ReactNode): ReactNode => <kbd>{children}</kbd>;

export function RichTextDemo(): ReactNode {
  const { t } = useParla([richText]);
  return (
    <ul className="values">
      {/* `strong`, `br` and `code` come from `createParla({ markup })`. */}
      <li>
        <code className="expr">{"t.richText.welcome({ name: 'Ada' })"}</code>
        <span className="bubble">{t.richText.welcome({ name: 'Ada' })}</span>
      </li>
      <li>
        <code className="expr">t.richText.address()</code>
        <span className="bubble">{t.richText.address()}</span>
      </li>
      <li>
        <code className="expr">{'t.richText.terms({ terms: link, privacy: link })'}</code>
        <span className="bubble">{t.richText.terms({ terms: link, privacy: link })}</span>
      </li>
      <li>
        <code className="expr">{'t.richText.nested({ link })'}</code>
        <span className="bubble">{t.richText.nested({ link })}</span>
      </li>
      <li>
        <code className="expr">{"t.richText.plan({ plan: 'Pro', date: renewal, badge })"}</code>
        <span className="bubble">{t.richText.plan({ plan: 'Pro', date: renewal, badge })}</span>
      </li>
      <li>
        <code className="expr">{'t.richText.shortcut({ kbd })'}</code>
        <span className="bubble">{t.richText.shortcut({ kbd })}</span>
      </li>
    </ul>
  );
}
