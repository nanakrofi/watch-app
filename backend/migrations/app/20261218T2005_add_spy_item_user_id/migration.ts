#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/2ed5c2c9e3dab95747b0cab7bcd8b95ef4cae6e1ab30585883d5630802afe7b9/contract';
import startContract from '../../snapshots/2ed5c2c9e3dab95747b0cab7bcd8b95ef4cae6e1ab30585883d5630802afe7b9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bde80adf5b37360a712187a3acfb554fe8d96e5a74356ad24124f4961ed19556/contract';
import endContract from '../../snapshots/bde80adf5b37360a712187a3acfb554fe8d96e5a74356ad24124f4961ed19556/contract.json' with { type: 'json' };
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
