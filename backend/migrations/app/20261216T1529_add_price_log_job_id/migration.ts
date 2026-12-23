#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/2cd5d9d38547ffa5485273a6485700283e91157c77d38dc8df90842e47c9fe18/contract';
import startContract from '../../snapshots/2cd5d9d38547ffa5485273a6485700283e91157c77d38dc8df90842e47c9fe18/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/38392c33e6e09ba0940ce29563c45ca425fb24a7500b288887d75dbce80e34c7/contract';
import endContract from '../../snapshots/38392c33e6e09ba0940ce29563c45ca425fb24a7500b288887d75dbce80e34c7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'PriceLog',
        column: col('jobId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'PriceLog',
        constraint: 'PriceLog_jobId_key',
        columns: ['jobId'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
