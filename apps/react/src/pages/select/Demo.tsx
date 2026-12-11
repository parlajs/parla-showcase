import { useParla } from '@parlajs/react';
import type { Translations } from '@parlajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { select } from '../../parla/namespaces/select.js';

const METHODS = ['card', 'transfer', 'cash'] as const;
const ROLES = ['admin', 'member'] as const;
// A constant, as JSX text may not start with `//`.
const ROLE_VALUES = "// 'admin', 'member', or any other string";

type Method = (typeof METHODS)[number];

/** Each key takes only its own params. */
function payment({
  t,
  method,
  last4,
  reference,
}: {
  t: Translations<typeof select>;
  method: Method;
  last4: string;
  reference: string;
}): string {
  if (method === 'card') {
    return t.select.payment({ method, last4 });
  }
  if (method === 'transfer') {
    return t.select.payment({ method, reference });
  }
  return t.select.payment({ method });
}

export function SelectDemo(): ReactNode {
  const { t } = useParla([select]);
  const [method, setMethod] = useState<Method>('card');
  const [last4, setLast4] = useState('4242');
  const [reference, setReference] = useState('INV-2048');
  const [role, setRole] = useState('member');

  return (
    <ul className="values">
      <li>
        <code className="expr">
          {'t.select.payment({ method: '}
          <span className="quoted">
            <select
              aria-label="method"
              value={method}
              onChange={(event) => {
                setMethod(METHODS[event.target.selectedIndex] ?? 'card');
              }}>
              {METHODS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </span>
          {method === 'card' && (
            <>
              , last4:{' '}
              <span className="quoted">
                <input
                  aria-label="last4"
                  value={last4}
                  onChange={(event) => {
                    setLast4(event.target.value);
                  }}
                />
              </span>
            </>
          )}
          {method === 'transfer' && (
            <>
              , reference:{' '}
              <span className="quoted">
                <input
                  aria-label="reference"
                  value={reference}
                  onChange={(event) => {
                    setReference(event.target.value);
                  }}
                />
              </span>
            </>
          )}
          {' })'}
        </code>
        <span className="bubble">{payment({ t, method, last4, reference })}</span>
      </li>
      <li>
        <code className="expr">
          <span className="tok-comment">{ROLE_VALUES}</span>
          {'t.select.role({ role: '}
          <span className="quoted">
            <input
              aria-label="role"
              list="roles"
              value={role}
              onChange={(event) => {
                setRole(event.target.value);
              }}
            />
          </span>
          {' })'}
          <datalist id="roles">
            {ROLES.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </code>
        <span className="bubble">{t.select.role({ role })}</span>
      </li>
    </ul>
  );
}
