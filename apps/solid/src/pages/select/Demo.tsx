import { useParla } from '@parlajs/solid';
import type { Translations } from '@parlajs/solid';
import { createSignal, For } from 'solid-js';
import type { Element } from 'solid-js';

import { select } from '../../parla/namespaces/select.js';

const METHODS = ['card', 'transfer', 'cash'] as const;
const ROLES = ['admin', 'member'] as const;

type Method = (typeof METHODS)[number];

/** Each key takes only its own params. */
function payment(
  t: Translations<typeof select>,
  { method, last4, reference }: { method: Method; last4: string; reference: string },
): string {
  if (method === 'card') {
    return t.select.payment({ method, last4 });
  }
  if (method === 'transfer') {
    return t.select.payment({ method, reference });
  }
  return t.select.payment({ method });
}

export function SelectDemo(): Element {
  const { t } = useParla([select]);
  const [method, setMethod] = createSignal<Method>('card');
  const [last4, setLast4] = createSignal('4242');
  const [reference, setReference] = createSignal('INV-2048');
  const [role, setRole] = createSignal('member');

  return (
    <ul class="values">
      <li>
        <code class="expr">
          {'t.select.payment({ method: '}
          <span class="quoted">
            <select
              aria-label="method"
              value={method()}
              onChange={(event) => {
                setMethod(METHODS[event.currentTarget.selectedIndex] ?? 'card');
              }}>
              <For each={METHODS}>{(option) => <option>{option}</option>}</For>
            </select>
          </span>
          {method() === 'card' && (
            <>
              , last4:{' '}
              <span class="quoted">
                <input
                  aria-label="last4"
                  value={last4()}
                  onInput={(event) => {
                    setLast4(event.currentTarget.value);
                  }}
                />
              </span>
            </>
          )}
          {method() === 'transfer' && (
            <>
              , reference:{' '}
              <span class="quoted">
                <input
                  aria-label="reference"
                  value={reference()}
                  onInput={(event) => {
                    setReference(event.currentTarget.value);
                  }}
                />
              </span>
            </>
          )}
          {' })'}
        </code>
        <span class="bubble">
          {payment(t, { method: method(), last4: last4(), reference: reference() })}
        </span>
      </li>
      <li>
        <code class="expr">
          <span class="tok-comment">{"// 'admin', 'member', or any other string"}</span>
          {'t.select.role({ role: '}
          <span class="quoted">
            <input
              aria-label="role"
              list="roles"
              value={role()}
              onInput={(event) => {
                setRole(event.currentTarget.value);
              }}
            />
          </span>
          {' })'}
          <datalist id="roles">
            <For each={ROLES}>{(option) => <option value={option} />}</For>
          </datalist>
        </code>
        <span class="bubble">{t.select.role({ role: role() })}</span>
      </li>
    </ul>
  );
}
