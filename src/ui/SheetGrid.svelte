<script lang="ts">
  import type { TableDef } from '../shared/schema';

  let { table, rows, onAddRow }: {
    table: TableDef;
    rows: Array<Record<string, unknown>>;
    onAddRow: (data: Record<string, unknown>) => Promise<void>;
  } = $props();

  let draft: Record<string, string> = $state({});

  async function submitRow() {
    const payload: Record<string, unknown> = {};
    for (const col of table.columns) {
      const raw = draft[col.name] ?? '';
      if (col.type === 'number') {
        payload[col.name] = raw === '' ? 0 : Number(raw);
      } else if (col.type === 'boolean') {
        payload[col.name] = raw === 'true' || raw === '1';
      } else {
        payload[col.name] = raw;
      }
    }
    await onAddRow(payload);
    draft = {};
  }
</script>

<div class="sheet-wrap">
  <h3>{table.label} <small>({table.name})</small></h3>
  <table>
    <thead>
      <tr>
        <th>id</th>
        {#each table.columns as col}
          <th>{col.name} <span class="badge">{col.type}</span></th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row}
        <tr>
          <td class="id-cell">{row.id}</td>
          {#each table.columns as col}
            <td>{row[col.name] ?? ''}</td>
          {/each}
        </tr>
      {/each}
      <tr class="draft-row">
        <td>+</td>
        {#each table.columns as col}
          <td>
            <input
              placeholder={col.required ? `${col.name}*` : col.name}
              bind:value={draft[col.name]}
            />
          </td>
        {/each}
      </tr>
    </tbody>
  </table>
  <button onclick={submitRow}>Agregar fila</button>
</div>

<style>
  .sheet-wrap { background: #fff; border: 1px solid #d0d7de; border-radius: 8px; padding: 16px; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
  th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; }
  th { background: #f8fafc; }
  .badge { font-size: 11px; color: #64748b; font-weight: normal; }
  input { width: 100%; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 6px; box-sizing: border-box; }
  button { background: #2563eb; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }
</style>
