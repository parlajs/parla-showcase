import { useLocale, useParla } from '@parlajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

/** The locale's categories, with the one `value` falls in marked. */
function Categories({ rules, value }: { rules: Intl.PluralRules; value: number }): ReactNode {
  const current = rules.select(value);
  return (
    <span className="categories" dir="ltr">
      {rules.resolvedOptions().pluralCategories.map((category) => (
        <span key={category} className={category === current ? 'category active' : 'category'}>
          {category}
        </span>
      ))}
    </span>
  );
}

export function PluralsDemo(): ReactNode {
  const { t } = useParla([pluralsIcu, pluralsMf2]);
  const { locale } = useLocale();
  const [count, setCount] = useState(3);
  const [place, setPlace] = useState(2);
  const cardinal = new Intl.PluralRules(locale);
  const ordinal = new Intl.PluralRules(locale, { type: 'ordinal' });
  const countField = (
    <input
      type="number"
      min={0}
      aria-label="count"
      value={count}
      onChange={(event) => {
        setCount(Math.max(0, event.target.valueAsNumber || 0));
      }}
    />
  );
  const placeField = (
    <input
      type="number"
      min={1}
      aria-label="place"
      value={place}
      onChange={(event) => {
        setPlace(Math.max(1, event.target.valueAsNumber || 0));
      }}
    />
  );

  return (
    <ul className="values">
      <li>
        <code className="expr">
          {'t.pluralsIcu.files({ count: '}
          {countField}
          {' })'}
        </code>
        <span className="bubble">{t.pluralsIcu.files({ count })}</span>
        <Categories rules={cardinal} value={count} />
      </li>
      <li>
        <code className="expr">
          {'t.pluralsMf2.files({ count: '}
          {countField}
          {' })'}
        </code>
        <span className="bubble">{t.pluralsMf2.files({ count })}</span>
        <Categories rules={cardinal} value={count} />
      </li>
      <li>
        <code className="expr">
          {'t.pluralsIcu.place({ place: '}
          {placeField}
          {' })'}
        </code>
        <span className="bubble">{t.pluralsIcu.place({ place })}</span>
        <Categories rules={ordinal} value={place} />
      </li>
      <li>
        <code className="expr">
          {'t.pluralsMf2.place({ place: '}
          {placeField}
          {' })'}
        </code>
        <span className="bubble">{t.pluralsMf2.place({ place })}</span>
        <Categories rules={ordinal} value={place} />
      </li>
    </ul>
  );
}
