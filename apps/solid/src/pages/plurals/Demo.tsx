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

  return (
    <>
      <div class="controls" dir="ltr">
        <label class="slider">
          <code>count</code>
          <input
            type="range"
            min={0}
            max={30}
            value={count()}
            onInput={(event) => {
              setCount(event.currentTarget.valueAsNumber);
            }}
          />
          <code>{count()}</code>
        </label>
        <label class="slider">
          <code>place</code>
          <input
            type="range"
            min={1}
            max={30}
            value={place()}
            onInput={(event) => {
              setPlace(event.currentTarget.valueAsNumber);
            }}
          />
          <code>{place()}</code>
        </label>
      </div>
      <table class="compare">
        <thead>
          <tr>
            <th />
            <th>ICU</th>
            <th>MF2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>
              <code>files</code> <Categories rules={cardinal()} value={count()} />
            </th>
            <td>
              <span class="bubble">{t.pluralsIcu.files({ count: count() })}</span>
            </td>
            <td>
              <span class="bubble">{t.pluralsMf2.files({ count: count() })}</span>
            </td>
          </tr>
          <tr>
            <th>
              <code>place</code> <Categories rules={ordinal()} value={place()} />
            </th>
            <td>
              <span class="bubble">{t.pluralsIcu.place({ place: place() })}</span>
            </td>
            <td>
              <span class="bubble">{t.pluralsMf2.place({ place: place() })}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
