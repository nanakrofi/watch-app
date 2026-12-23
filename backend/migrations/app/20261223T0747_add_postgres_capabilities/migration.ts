#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/f8d01e2107c3f1c27b9e22344b365aff5689b9bdf5032941690c4a2855b1ac02/contract';
import endContract from '../../snapshots/f8d01e2107c3f1c27b9e22344b365aff5689b9bdf5032941690c4a2855b1ac02/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ff0f7ef4452923dbfe675d9509240c5fdb9d6d1468fa1a08ef8c55dcdfab3ea5/contract';
import startContract from '../../snapshots/ff0f7ef4452923dbfe675d9509240c5fdb9d6d1468fa1a08ef8c55dcdfab3ea5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

MigrationCLI.run(import.meta.url, M);
