#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/ee712d844785e8323e38d06edc3cb6fe1bdcf8eb7e5ba199d1760a0154e71e3c/contract';
import startContract from '../../snapshots/ee712d844785e8323e38d06edc3cb6fe1bdcf8eb7e5ba199d1760a0154e71e3c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ff0f7ef4452923dbfe675d9509240c5fdb9d6d1468fa1a08ef8c55dcdfab3ea5/contract';
import endContract from '../../snapshots/ff0f7ef4452923dbfe675d9509240c5fdb9d6d1468fa1a08ef8c55dcdfab3ea5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'SpyItem',
        column: 'userId',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
