declare module "node:sqlite" {
  export interface StatementSync {
    get(...params: (string | number | bigint | Uint8Array | null)[]): Record<string, unknown> | undefined;
    all(...params: (string | number | bigint | Uint8Array | null)[]): Record<string, unknown>[];
    run(...params: (string | number | bigint | Uint8Array | null)[]): {
      changes: number | bigint;
      lastInsertRowid: number | bigint;
    };
  }

  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}
