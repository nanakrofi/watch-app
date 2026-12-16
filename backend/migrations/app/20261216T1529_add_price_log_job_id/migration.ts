#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/e71f6fdcfdf74e8d90de7f8eb70673a5534815f7dae05a3152291b959c2a0c91/contract';
import startContract from '../../snapshots/e71f6fdcfdf74e8d90de7f8eb70673a5534815f7dae05a3152291b959c2a0c91/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ee3840beba49e015701ea72cc83dc939021779395f5879792ca0ecd61a6a69ca/contract';
import endContract from '../../snapshots/ee3840beba49e015701ea72cc83dc939021779395f5879792ca0ecd61a6a69ca/contract.json' with { type: 'json' };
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
