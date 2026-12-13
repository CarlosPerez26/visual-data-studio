<script lang="ts">
  import type { RelationDef, TableDef } from '../shared/schema';

  let { tables, relations, onCreateRelation }: {
    tables: TableDef[];
    relations: RelationDef[];
    onCreateRelation: (rel: Omit<RelationDef, 'id'>) => Promise<void>;
  } = $props();

  let selectedFrom: { table: string; column: string } | null = $state(null);

  async function handleColumnClick(tableName: string, colName: string) {
    if (!selectedFrom) {
      selectedFrom = { table: tableName, column: colName };
      return;
    }
    if (selectedFrom.table !== tableName) {
      await onCreateRelation({
        fromTable: selectedFrom.table,
        fromColumn: selectedFrom.column,
        toTable: tableName,
        toColumn: colName,
        cardinality: '1:N',
        description: `${selectedFrom.table}.${selectedFrom.column} -> ${tableName}.${colName}`,
      });
    }
    selectedFrom = null;
  }
</script>

<div class="canvas">
  <p class="hint">
    {#if selectedFrom}
      Origen seleccionado: <strong>{selectedFrom.table}.{selectedFrom.column}</strong> — haz clic en la columna destino.
    {:else}
      Haz clic en una columna origen y luego en la columna destino para conectar entidades.
    {/if}
  </p>

  <div class="nodes">
    {#each tables as t}
      <div class="node">
        <div class="node-title">{t.label} ({t.name})</div>
        <button class="col-btn" onclick={() => handleColumnClick(t.name, 'id')}>id (PK)</button>
        {#each t.columns as c}
          <button class="col-btn" onclick={() => handleColumnClick(t.name, c.name)}>
            {c.name}: {c.type}
          </button>
        {/each}
      </div>
    {/each}
  </div>

  <h4>Relaciones activas ({relations.length})</h4>
  <ul>
    {#each relations as r}
      <li><strong>{r.fromTable}.{r.fromColumn}</strong> → <strong>{r.toTable}.{r.toColumn}</strong> ({r.cardinality})</li>
    {/each}
  </ul>
</div>

<style>
  .canvas { background: #f8fafc; border: 1px dashed #94a3b8; border-radius: 8px; padding: 16px; }
  .hint { margin-top: 0; color: #334155; font-size: 14px; }
  .nodes { display: flex; flex-wrap: wrap; gap: 16px; margin: 12px 0; }
  .node { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; width: 220px; overflow: hidden; }
  .node-title { background: #1e293b; color: #fff; padding: 8px 10px; font-weight: 600; font-size: 13px; }
  .col-btn { display: block; width: 100%; text-align: left; background: #fff; border: none; border-top: 1px solid #f1f5f9; padding: 7px 10px; cursor: pointer; font-size: 13px; }
  .col-btn:hover { background: #eff6ff; }
</style>
