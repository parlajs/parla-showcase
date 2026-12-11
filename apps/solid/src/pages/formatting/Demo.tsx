import { useLocale, useParla } from '@parlajs/solid';
import { createMemo, createSignal, For, onSettled } from 'solid-js';
import type { Accessor, Element } from 'solid-js';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

function createNow(): Accessor<Date> {
  const [now, setNow] = createSignal(new Date());
  onSettled(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return (): void => {
      clearInterval(id);
    };
  });
  return now;
}

export function FormattingDemo(): Element {
  const { t } = useParla([formatting]);
  const { locale } = useLocale();
  const [amount, setAmount] = createSignal(1234.5);
  const [currency, setCurrency] = createSignal('EUR');
  const [days, setDays] = createSignal(1);
  const now = createNow();
  const currencies = createMemo(() => new Intl.DisplayNames([locale()], { type: 'currency' }));

  return (
    <>
      <div class="controls">
        <label>
          {t.formatting.input.amount()}
          <input
            type="number"
            step="0.01"
            value={amount()}
            onInput={(event) => {
              setAmount(Number(event.currentTarget.value));
            }}
          />
        </label>
        <label>
          {t.formatting.input.currency()}
          <select
            onChange={(event) => {
              setCurrency(event.currentTarget.value);
            }}>
            <For each={CURRENCIES}>
              {(code) => (
                <option value={code} selected={code === currency()}>
                  {currencies().of(code)}
                </option>
              )}
            </For>
          </select>
        </label>
        <label class="slider">
          {t.formatting.input.days()}
          <input
            type="range"
            min={-7}
            max={14}
            value={days()}
            onInput={(event) => {
              setDays(event.currentTarget.valueAsNumber);
            }}
          />
          <code dir="ltr">{days()}</code>
        </label>
      </div>
      <ul class="values">
        <li>
          <code class="expr">
            {'t.formatting.price({ amount: amount(), currency: currency() })'}
          </code>
          <span class="bubble">
            {t.formatting.price({ amount: amount(), currency: currency() })}
          </span>
        </li>
        <li>
          <code class="expr">{'t.formatting.distance({ km: 42.195 })'}</code>
          <span class="bubble">{t.formatting.distance({ km: 42.195 })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.speed({ kmh: 129.7 })'}</code>
          <span class="bubble">{t.formatting.speed({ kmh: 129.7 })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.share({ ratio: 0.2563 })'}</code>
          <span class="bubble">{t.formatting.share({ ratio: 0.2563 })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.views({ views: 1_284_000 })'}</code>
          <span class="bubble">{t.formatting.views({ views: 1_284_000 })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.date({ when: now() })'}</code>
          <span class="bubble">{t.formatting.date({ when: now() })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.time({ when: now() })'}</code>
          <span class="bubble">{t.formatting.time({ when: now() })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.datetime({ when: now() })'}</code>
          <span class="bubble">{t.formatting.datetime({ when: now() })}</span>
        </li>
        <li>
          <code class="expr">{'t.formatting.relative({ days: days() })'}</code>
          <span class="bubble">{t.formatting.relative({ days: days() })}</span>
        </li>
      </ul>
    </>
  );
}
