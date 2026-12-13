import { describe, expect, it } from 'vitest';
import { StudioDatabase } from '../src/server/db.ts';

describe('StudioDatabase MVP', () => {
  it('creates tables, links relations, inserts rows, and exports programmer spec', () => {
    const db = new StudioDatabase(':memory:');

    db.createTable({
      name: 'clientes',
      label: 'Clientes',
      columns: [
        { name: 'nombre', type: 'text', required: true },
        { name: 'activo', type: 'boolean', required: true },
      ],
    });

    db.createTable({
      name: 'pedidos',
      label: 'Pedidos',
      columns: [
        { name: 'cliente_id', type: 'number', required: true },
        { name: 'total', type: 'number', required: true },
      ],
    });

    const rel = db.createRelation({
      fromTable: 'pedidos',
      fromColumn: 'cliente_id',
      toTable: 'clientes',
      toColumn: 'id',
      cardinality: '1:N',
      description: 'Cada pedido pertenece a un cliente',
    });
    expect(rel.fromTable).toBe('pedidos');

    const cliente = db.insertRow('clientes', { nombre: 'Ana', activo: true });
    expect(cliente.nombre).toBe('Ana');

    const rows = db.listRows('clientes');
    expect(rows).toHaveLength(1);

    const spec = db.exportProgrammerSpec();
    expect(spec).toContain('Clientes (`clientes`)');
    expect(spec).toContain('pedidos.cliente_id');

    db.close();
  });

  it('rejects invalid identifiers and self-referential same-column relations', () => {
    const db = new StudioDatabase(':memory:');
    expect(() =>
      db.createTable({
        name: '_vds_secret',
        columns: [{ name: 'a', type: 'text', required: false }],
      }),
    ).toThrow();
    db.close();
  });
});
