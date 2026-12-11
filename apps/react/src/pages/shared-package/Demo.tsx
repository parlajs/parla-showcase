import { useParla } from '@parlajs/react';
import { common } from '@showcase/ui/namespaces/common.js';
import { Pagination } from '@showcase/ui/react';
import { useState } from 'react';
import type { ReactNode } from 'react';

const TOTAL = 12;

export function SharedPackageDemo(): ReactNode {
  // The package's own namespace object, used here as the app's own.
  const { t } = useParla([common]);
  const [page, setPage] = useState(1);
  return (
    <>
      <Pagination page={page} total={TOTAL} onChange={setPage} />
      <pre className="call">t.common.pager.status({`{ page: ${page}, total: ${TOTAL} }`})</pre>
      <p className="output bubble">{t.common.pager.status({ page, total: TOTAL })}</p>
    </>
  );
}
