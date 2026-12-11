import { useLocale, useParla } from '@parlajs/solid';
import { createMemo, createSignal, For } from 'solid-js';
import type { Element } from 'solid-js';

import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

/** The locale's categories, with the one `value` falls in marked. */
function Categories(props: { readonly rules: Intl.PluralRules; readonly value: number }): Element {
  return (
    <span class="categories" dir="ltr">
      <For each={props.rules.resolvedOptions().pluralCategories}>
        {(category) => (
          <span class={['category', { active: category === props.rules.select(props.value) }]}>
            {category}
          </span>
        )}
      </For>
    </span>
  );
}

export function PluralsDemo(): Element {
  const { t } = useParla([pluralsIcu, pluralsMf2]);
  const { locale } = useLocale();
  const [count, setCount] = createSignal(3);
  const [place, setPlace] = createSignal(2);
  const cardinal = createMemo(() => new Intl.PluralRules(locale()));
  const ordinal = createMemo(() => new Intl.PluralRules(locale(), { type: 'ordinal' }));
  // A JSX element is one DOM node: each row needs its own field.
  const countField = (): Element => (
    <input
      type="number"
      min={0}
      aria-label="count"
      value={count()}
      onInput={(event) => {
        setCount(Math.max(0, event.currentTarget.valueAsNumber || 0));
      }}
    />
  );
  const placeField = (): Element => (
    <input
      type="number"
      min={1}
      aria-label="place"
      value={place()}
      onInput={(event) => {
        setPlace(Math.max(1, event.currentTarget.valueAsNumber || 0));
      }}
    />
  );

  return (
    <ul class="values">
      <li>
        <code class="expr">
          {'t.pluralsIcu.files({ count: '}
          {countField()}
          {' })'}
        </code>
        <span class="bubble">{t.pluralsIcu.files({ count: count() })}</span>
        <Categories rules={cardinal()} value={count()} />
      </li>
      <li>
        <code class="expr">
          {'t.pluralsMf2.files({ count: '}
          {countField()}
          {' })'}
        </code>
        <span class="bubble">{t.pluralsMf2.files({ count: count() })}</span>
        <Categories rules={cardinal()} value={count()} />
      </li>
      <li>
        <code class="expr">
          {'t.pluralsIcu.place({ place: '}
          {placeField()}
          {' })'}
        </code>
        <span class="bubble">{t.pluralsIcu.place({ place: place() })}</span>
        <Categories rules={ordinal()} value={place()} />
      </li>
      <li>
        <code class="expr">
          {'t.pluralsMf2.place({ place: '}
          {placeField()}
          {' })'}
        </code>
        <span class="bubble">{t.pluralsMf2.place({ place: place() })}</span>
        <Categories rules={ordinal()} value={place()} />
      </li>
    </ul>
  );
}
