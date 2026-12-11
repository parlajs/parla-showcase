import { useParla } from '@parlajs/solid';
import { common } from '@showcase/ui/namespaces/common.js';
import { Pagination } from '@showcase/ui/solid';
import { createSignal } from 'solid-js';
import type { Element } from 'solid-js';

const TOTAL = 12;

export function SharedPackageDemo(): Element {
  // The package's own namespace object, used here as the app's own.
  const { t } = useParla([common]);
  const [page, setPage] = createSignal(1);
  return (
    <>
      <Pagination
        page={page()}
        total={TOTAL}
        onChange={(next) => {
          setPage(next);
        }}
      />
      <ul class="values">
        <li>
          <code class="expr">{`t.common.pager.status({ page: ${page()}, total: ${TOTAL} })`}</code>
          <span class="bubble">{t.common.pager.status({ page: page(), total: TOTAL })}</span>
        </li>
      </ul>
    </>
  );
}
