#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/ee712d844785e8323e38d06edc3cb6fe1bdcf8eb7e5ba199d1760a0154e71e3c/contract';
import endContract from '../../snapshots/ee712d844785e8323e38d06edc3cb6fe1bdcf8eb7e5ba199d1760a0154e71e3c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/38392c33e6e09ba0940ce29563c45ca425fb24a7500b288887d75dbce80e34c7/contract';
import startContract from '../../snapshots/38392c33e6e09ba0940ce29563c45ca425fb24a7500b288887d75dbce80e34c7/contract.json' with { type: 'json' };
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
