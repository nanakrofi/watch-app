#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/b4fb13c3ec4d971007aa05a68b1cd5f694d8c433715109f6a29e28635e79ac42/contract';
import startContract from '../../snapshots/b4fb13c3ec4d971007aa05a68b1cd5f694d8c433715109f6a29e28635e79ac42/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fb7591f50563942e923e2b2094308c5e6f3f4f948be03f1b8d82c5b264166cae/contract';
import endContract from '../../snapshots/fb7591f50563942e923e2b2094308c5e6f3f4f948be03f1b8d82c5b264166cae/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'PriceLog', column: 'createdAt' }),
      this.setDefault({
        schema: 'public',
        table: 'PriceLog',
        column: col('updatedAt', 'timestamptz(3)', {
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
