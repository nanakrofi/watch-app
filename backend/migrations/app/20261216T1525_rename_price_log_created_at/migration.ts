#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/de2d27b19e0318266603310e5f0948f76d469fb6d6b78fe1dd0cf497e9ba9367/contract';
import startContract from '../../snapshots/de2d27b19e0318266603310e5f0948f76d469fb6d6b78fe1dd0cf497e9ba9367/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/2cd5d9d38547ffa5485273a6485700283e91157c77d38dc8df90842e47c9fe18/contract';
import endContract from '../../snapshots/2cd5d9d38547ffa5485273a6485700283e91157c77d38dc8df90842e47c9fe18/contract.json' with { type: 'json' };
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
