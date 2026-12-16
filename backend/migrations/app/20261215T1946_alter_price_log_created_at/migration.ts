#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/7bdd3060805b1aab595f74203cbcc08f4fb7384b94f8796deae22f6afe295362/contract';
import startContract from '../../snapshots/7bdd3060805b1aab595f74203cbcc08f4fb7384b94f8796deae22f6afe295362/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8d98d41acea3e225adee79980ed1709409f8fbc57daa15c0ee41337c7b18471b/contract';
import endContract from '../../snapshots/8d98d41acea3e225adee79980ed1709409f8fbc57daa15c0ee41337c7b18471b/contract.json' with { type: 'json' };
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
