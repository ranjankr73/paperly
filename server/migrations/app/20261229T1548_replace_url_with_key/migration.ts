#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/c3304915630822dd9e01db56f43bb0d615c41f6a3a229627cb062035990cfde7/contract';
import startContract from '../../snapshots/c3304915630822dd9e01db56f43bb0d615c41f6a3a229627cb062035990cfde7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fba90a75cac7d58ecdb4a14b76d3366dba2d973366587bfae5c5237227d8ed58/contract';
import endContract from '../../snapshots/fba90a75cac7d58ecdb4a14b76d3366dba2d973366587bfae5c5237227d8ed58/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({ schema: 'public', table: 'File', column: 'url', to: 'key' }),
      this.setDefault({
        schema: 'public',
        table: 'File',
        column: col('updatedAt', 'timestamptz(3)', {
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
