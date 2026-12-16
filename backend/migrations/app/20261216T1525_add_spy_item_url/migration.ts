#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/061425b6ed612c6f454382f6a6425518e726aa40ab53de555c606c1946cd4bc8/contract';
import endContract from '../../snapshots/061425b6ed612c6f454382f6a6425518e726aa40ab53de555c606c1946cd4bc8/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8d98d41acea3e225adee79980ed1709409f8fbc57daa15c0ee41337c7b18471b/contract';
import startContract from '../../snapshots/8d98d41acea3e225adee79980ed1709409f8fbc57daa15c0ee41337c7b18471b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'SpyItem',
        column: col('url', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
