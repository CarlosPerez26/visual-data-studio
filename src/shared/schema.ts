export type ColumnType = 'text' | 'number' | 'boolean' | 'date';

export interface ColumnDef {
  name: string;
  type: ColumnType;
  required: boolean;
}

export interface TableDef {
  name: string;
  label: string;
  x: number;
  y: number;
  columns: ColumnDef[];
}

export interface RelationDef {
  id: string;
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
  cardinality: '1:N' | '1:1' | 'N:M';
  description: string;
}

const IDENTIFIER_RE = /^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/;

export function validateIdentifier(name: string, kind: string): void {
  if (!IDENTIFIER_RE.test(name)) {
    throw new Error(`Identificador inválido para ${kind}: "${name}". Usa letras, números y guión bajo.`);
  }
  if (name.startsWith('_vds_')) {
    throw new Error(`El prefijo "_vds_" está reservado por el sistema.`);
  }
}

export function sqlTypeFor(colType: ColumnType): string {
  switch (colType) {
    case 'number':
      return 'REAL';
    case 'boolean':
      return 'INTEGER';
    case 'text':
    case 'date':
    default:
      return 'TEXT';
  }
}

export function validateRelation(rel: Omit<RelationDef, 'id'>, tables: TableDef[]): void {
  if (rel.fromTable === rel.toTable && rel.fromColumn === rel.toColumn) {
    throw new Error('No se puede crear una relación autoreferenciada sobre la misma columna.');
  }
  const source = tables.find((t) => t.name === rel.fromTable);
  const target = tables.find((t) => t.name === rel.toTable);
  if (!source) throw new Error(`Tabla origen "${rel.fromTable}" no existe.`);
  if (!target) throw new Error(`Tabla destino "${rel.toTable}" no existe.`);
  if (!source.columns.some((c) => c.name === rel.fromColumn)) {
    throw new Error(`Columna "${rel.fromColumn}" no existe en "${rel.fromTable}".`);
  }
  if (rel.toColumn !== 'id' && !target.columns.some((c) => c.name === rel.toColumn)) {
    throw new Error(`Columna "${rel.toColumn}" no existe en "${rel.toTable}".`);
  }
}
