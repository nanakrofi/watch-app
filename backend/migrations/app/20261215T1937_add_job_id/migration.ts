#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7bdd3060805b1aab595f74203cbcc08f4fb7384b94f8796deae22f6afe295362/contract';
import endContract from '../../snapshots/7bdd3060805b1aab595f74203cbcc08f4fb7384b94f8796deae22f6afe295362/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d85eab5964303f7b769a4bc75c40c481f817efb2f0146df1fbd452a89ba4f511/contract';
import startContract from '../../snapshots/d85eab5964303f7b769a4bc75c40c481f817efb2f0146df1fbd452a89ba4f511/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'SpyItem',
        column: 'jobId',
        type: 'text',
      }),
      this.addUnique({
        schema: 'public',
        table: 'SpyItem',
        constraint: 'SpyItem_jobId_key',
        columns: ['jobId'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
