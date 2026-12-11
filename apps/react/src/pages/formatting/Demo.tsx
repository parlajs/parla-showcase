import { useLocale, useParla } from '@parlajs/react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return (): void => {
      clearInterval(id);
    };
  }, []);
  return now;
}

export function FormattingDemo(): ReactNode {
  const { t } = useParla([formatting]);
  const { locale } = useLocale();
  const [amount, setAmount] = useState(1234.5);
  const [currency, setCurrency] = useState('EUR');
  const [days, setDays] = useState(1);
  const now = useNow();
  const currencies = new Intl.DisplayNames([locale], { type: 'currency' });

  return (
    <>
      <div className="controls">
        <label>
          {t.formatting.input.amount()}
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(event) => {
              setAmount(Number(event.target.value));
            }}
          />
        </label>
        <label>
          {t.formatting.input.currency()}
          <select
            value={currency}
            onChange={(event) => {
              setCurrency(event.target.value);
            }}>
            {CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {currencies.of(code)}
              </option>
            ))}
          </select>
        </label>
        <label className="slider">
          {t.formatting.input.days()}
          <input
            type="range"
            min={-7}
            max={14}
            value={days}
            onChange={(event) => {
              setDays(Number(event.target.value));
            }}
          />
          <code dir="ltr">{days}</code>
        </label>
      </div>
      <ul className="values">
        <li>
          <code className="expr">{'t.formatting.price({ amount, currency })'}</code>
          <span className="bubble">{t.formatting.price({ amount, currency })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.distance({ km: 42.195 })'}</code>
          <span className="bubble">{t.formatting.distance({ km: 42.195 })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.speed({ kmh: 129.7 })'}</code>
          <span className="bubble">{t.formatting.speed({ kmh: 129.7 })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.share({ ratio: 0.2563 })'}</code>
          <span className="bubble">{t.formatting.share({ ratio: 0.2563 })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.views({ views: 1_284_000 })'}</code>
          <span className="bubble">{t.formatting.views({ views: 1_284_000 })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.date({ when: now })'}</code>
          <span className="bubble">{t.formatting.date({ when: now })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.time({ when: now })'}</code>
          <span className="bubble">{t.formatting.time({ when: now })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.datetime({ when: now })'}</code>
          <span className="bubble">{t.formatting.datetime({ when: now })}</span>
        </li>
        <li>
          <code className="expr">{'t.formatting.relative({ days })'}</code>
          <span className="bubble">{t.formatting.relative({ days })}</span>
        </li>
      </ul>
    </>
  );
}
