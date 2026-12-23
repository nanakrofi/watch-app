#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/de2d27b19e0318266603310e5f0948f76d469fb6d6b78fe1dd0cf497e9ba9367/contract';
import endContract from '../../snapshots/de2d27b19e0318266603310e5f0948f76d469fb6d6b78fe1dd0cf497e9ba9367/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/fb7591f50563942e923e2b2094308c5e6f3f4f948be03f1b8d82c5b264166cae/contract';
import startContract from '../../snapshots/fb7591f50563942e923e2b2094308c5e6f3f4f948be03f1b8d82c5b264166cae/contract.json' with { type: 'json' };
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
