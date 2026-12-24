#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b4fb13c3ec4d971007aa05a68b1cd5f694d8c433715109f6a29e28635e79ac42/contract';
import endContract from '../../snapshots/b4fb13c3ec4d971007aa05a68b1cd5f694d8c433715109f6a29e28635e79ac42/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d2e895fb8e7d2365b11115429d981bb0a4c4a73a5ef5de2d8381991ac1566aef/contract';
import startContract from '../../snapshots/d2e895fb8e7d2365b11115429d981bb0a4c4a73a5ef5de2d8381991ac1566aef/contract.json' with { type: 'json' };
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
