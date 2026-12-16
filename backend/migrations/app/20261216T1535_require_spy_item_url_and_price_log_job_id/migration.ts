#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2ed5c2c9e3dab95747b0cab7bcd8b95ef4cae6e1ab30585883d5630802afe7b9/contract';
import endContract from '../../snapshots/2ed5c2c9e3dab95747b0cab7bcd8b95ef4cae6e1ab30585883d5630802afe7b9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ee3840beba49e015701ea72cc83dc939021779395f5879792ca0ecd61a6a69ca/contract';
import startContract from '../../snapshots/ee3840beba49e015701ea72cc83dc939021779395f5879792ca0ecd61a6a69ca/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setNotNull({ schema: 'public', table: 'PriceLog', column: 'jobId' }),
      this.setNotNull({ schema: 'public', table: 'SpyItem', column: 'url' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
