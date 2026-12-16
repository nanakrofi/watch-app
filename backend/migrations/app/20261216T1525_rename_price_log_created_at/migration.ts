#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/061425b6ed612c6f454382f6a6425518e726aa40ab53de555c606c1946cd4bc8/contract';
import startContract from '../../snapshots/061425b6ed612c6f454382f6a6425518e726aa40ab53de555c606c1946cd4bc8/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e71f6fdcfdf74e8d90de7f8eb70673a5534815f7dae05a3152291b959c2a0c91/contract';
import endContract from '../../snapshots/e71f6fdcfdf74e8d90de7f8eb70673a5534815f7dae05a3152291b959c2a0c91/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'PriceLog',
        column: 'updatedAt',
        to: 'createdAt',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
