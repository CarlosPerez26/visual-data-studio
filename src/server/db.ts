import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import {
  type ColumnDef,
  type RelationDef,
  type TableDef,
  sqlTypeFor,
  validateIdentifier,
  validateRelation,
} from '../shared/schema.ts';

export class StudioDatabase {
  private db: DatabaseSync;

  constructor(dbPath = 'studio.db') {
    this.db = new DatabaseSync(dbPath);
    this.initMeta();
  }

  private initMeta(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS _vds_tables (
        name TEXT PRIMARY KEY,
        label TEXT NOT NULL,
        x INTEGER NOT NULL DEFAULT 60,
        y INTEGER NOT NULL DEFAULT 60,
        columns_json TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS _vds_relations (
        id TEXT PRIMARY KEY,
        from_table TEXT NOT NULL,
        from_column TEXT NOT NULL,
        to_table TEXT NOT NULL,
        to_column TEXT NOT NULL,
        cardinality TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT ''
      );
    `);
  }

  listTables(): TableDef[] {
    const stmt = this.db.prepare('SELECT name, label, x, y, columns_json FROM _vds_tables ORDER BY name');
    const rows = stmt.all() as Array<{ name: string; label: string; x: number; y: number; columns_json: string }>;
    return rows.map((r) => ({
      name: r.name,
      label: r.label,
      x: r.x,
      y: r.y,
      columns: JSON.parse(r.columns_json) as ColumnDef[],
    }));
  }

  createTable(input: { name: string; label?: string; x?: number; y?: number; columns: ColumnDef[] }): TableDef {
    validateIdentifier(input.name, 'tabla');
    if (!input.columns || input.columns.length === 0) {
      throw new Error('La tabla debe tener al menos una columna.');
    }
    for (const col of input.columns) {
      validateIdentifier(col.name, 'columna');
    }

    const colSql = input.columns
      .map((c) => `"${c.name}" ${sqlTypeFor(c.type)}${c.required ? ' NOT NULL' : ''}`)
      .join(', ');

    this.db.exec(`CREATE TABLE IF NOT EXISTS "${input.name}" (id INTEGER PRIMARY KEY AUTOINCREMENT, ${colSql});`);

    const table: TableDef = {
      name: input.name,
      label: input.label?.trim() || input.name,
      x: input.x ?? 80,
      y: input.y ?? 80,
      columns: input.columns,
    };

    const insert = this.db.prepare(
      'INSERT OR REPLACE INTO _vds_tables (name, label, x, y, columns_json) VALUES (?, ?, ?, ?, ?)',
    );
    insert.run(table.name, table.label, table.x, table.y, JSON.stringify(table.columns));
    return table;
  }

  listRelations(): RelationDef[] {
    const stmt = this.db.prepare(
      'SELECT id, from_table, from_column, to_table, to_column, cardinality, description FROM _vds_relations',
    );
    const rows = stmt.all() as Array<{
      id: string;
      from_table: string;
      from_column: string;
      to_table: string;
      to_column: string;
      cardinality: '1:N' | '1:1' | 'N:M';
      description: string;
    }>;
    return rows.map((r) => ({
      id: r.id,
      fromTable: r.from_table,
      fromColumn: r.from_column,
      toTable: r.to_table,
      toColumn: r.to_column,
      cardinality: r.cardinality,
      description: r.description,
    }));
  }

  createRelation(input: Omit<RelationDef, 'id'>): RelationDef {
    const tables = this.listTables();
    validateRelation(input, tables);

    const rel: RelationDef = { id: randomUUID(), ...input };
    const stmt = this.db.prepare(
      'INSERT INTO _vds_relations (id, from_table, from_column, to_table, to_column, cardinality, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
    );
    stmt.run(rel.id, rel.fromTable, rel.fromColumn, rel.toTable, rel.toColumn, rel.cardinality, rel.description);
    return rel;
  }

  listRows(tableName: string): Array<Record<string, unknown>> {
    validateIdentifier(tableName, 'tabla');
    const stmt = this.db.prepare(`SELECT * FROM "${tableName}" ORDER BY id ASC LIMIT 200`);
    return stmt.all() as Array<Record<string, unknown>>;
  }

  insertRow(tableName: string, data: Record<string, unknown>): Record<string, unknown> {
    validateIdentifier(tableName, 'tabla');
    const table = this.listTables().find((t) => t.name === tableName);
    if (!table) throw new Error(`Tabla "${tableName}" no registrada.`);

    const cols = table.columns.map((c) => c.name);
    const placeholders = cols.map(() => '?').join(', ');
    const quotedCols = cols.map((c) => `"${c}"`).join(', ');
    const values = cols.map((c) => {
      const val = data[c];
      if (val === undefined) return null;
      if (typeof val === 'boolean') return val ? 1 : 0;
      return val as string | number | null;
    });

    const stmt = this.db.prepare(`INSERT INTO "${tableName}" (${quotedCols}) VALUES (${placeholders})`);
    const result = stmt.run(...values);
    const row = this.db.prepare(`SELECT * FROM "${tableName}" WHERE id = ?`).get(result.lastInsertRowid);
    return row as Record<string, unknown>;
  }

  exportProgrammerSpec(): string {
    const tables = this.listTables();
    const relations = this.listRelations();
    const lines: string[] = [
      '# Especificación de Sistema de Datos (Visual Data Studio)',
      '',
      '## Entidades',
    ];
    for (const t of tables) {
      lines.push(`### ${t.label} (\`${t.name}\`)`);
      for (const c of t.columns) {
        lines.push(`- \`${c.name}\`: ${c.type}${c.required ? ' (obligatorio)' : ' (opcional)'}`);
      }
      lines.push('');
    }
    lines.push('## Relaciones');
    if (relations.length === 0) {
      lines.push('_Sin relaciones definidas todavía._');
    } else {
      for (const r of relations) {
        lines.push(
          `- **${r.fromTable}.${r.fromColumn}** -> **${r.toTable}.${r.toColumn}** (${r.cardinality}): ${r.description || 'Sin descripción'}`,
        );
      }
    }
    return lines.join('\n');
  }

  close(): void {
    this.db.close();
  }
}
