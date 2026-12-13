<script lang="ts">
  import { onMount } from 'svelte';
  import type { RelationDef, TableDef } from '../shared/schema';
  import SheetGrid from './SheetGrid.svelte';
  import RelationCanvas from './RelationCanvas.svelte';

  let tab: 'sheets' | 'relations' | 'spec' = $state('sheets');
  let tables: TableDef[] = $state([]);
  let relations: RelationDef[] = $state([]);
  let activeTable: string = $state('');
  let rows: Array<Record<string, unknown>> = $state([]);
  let specMarkdown: string = $state('');
  let errorMsg: string = $state('');

  async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
    const res = await fetch(url, init);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error((body as { error?: string }).error ?? `Error HTTP ${res.status}`);
    }
    return body as T;
  }

  async function refresh() {
    try {
      errorMsg = '';
      const [tRes, rRes, sRes] = await Promise.all([
        requestJson<{ tables?: TableDef[] }>('/api/tables'),
        requestJson<{ relations?: RelationDef[] }>('/api/relations'),
        requestJson<{ markdown?: string }>('/api/export-spec'),
      ]);
      tables = tRes.tables ?? [];
      relations = rRes.relations ?? [];
      specMarkdown = sRes.markdown ?? '';
      if (!activeTable && tables.length > 0) {
        activeTable = tables[0].name;
      }
      if (activeTable) {
        const rowsRes = await requestJson<{ rows?: Array<Record<string, unknown>> }>(
          `/api/tables/${activeTable}/rows`,
        );
        rows = rowsRes.rows ?? [];
      }
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
    }
  }

  async function addRow(data: Record<string, unknown>) {
    if (!activeTable) return;
    try {
      errorMsg = '';
      await requestJson(`/api/tables/${activeTable}/rows`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      await refresh();
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
    }
  }

  async function createRelation(rel: Omit<RelationDef, 'id'>) {
    try {
      errorMsg = '';
      await requestJson('/api/relations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rel),
      });
      await refresh();
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
    }
  }

  onMount(refresh);
</script>

<main>
  <header>
    <h1>Visual Data Studio</h1>
    <nav>
      <button class:active={tab === 'sheets'} onclick={() => (tab = 'sheets')}>Vista Sheets</button>
      <button class:active={tab === 'relations'} onclick={() => (tab = 'relations')}>Relaciones</button>
      <button class:active={tab === 'spec'} onclick={() => (tab = 'spec')}>Especificación</button>
    </nav>
  </header>

  {#if errorMsg}
    <div class="error-banner" role="alert">
      <span>{errorMsg}</span>
      <button onclick={() => (errorMsg = '')}>Cerrar</button>
    </div>
  {/if}

  {#if tab === 'sheets'}
    {#if tables.length > 0}
      <div class="tabs-bar">
        {#each tables as t}
          <button class:active={activeTable === t.name} onclick={() => { activeTable = t.name; refresh(); }}>
            {t.label}
          </button>
        {/each}
      </div>
      {#if tables.find((t) => t.name === activeTable)}
        <SheetGrid table={tables.find((t) => t.name === activeTable)!} {rows} onAddRow={addRow} />
      {/if}
    {:else}
      <p>No hay tablas creadas aún.</p>
    {/if}
  {:else if tab === 'relations'}
    <RelationCanvas {tables} {relations} onCreateRelation={createRelation} />
  {:else}
    <pre class="spec">{specMarkdown}</pre>
  {/if}
</main>

<style>
  main { max-width: 980px; margin: 24px auto; font-family: system-ui, sans-serif; padding: 0 16px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  nav button, .tabs-bar button { margin-right: 8px; padding: 8px 12px; border: 1px solid #cbd5e1; background: #fff; border-radius: 6px; cursor: pointer; }
  button.active { background: #0f172a; color: #fff; border-color: #0f172a; }
  .tabs-bar { margin-bottom: 12px; }
  .error-banner { display: flex; justify-content: space-between; align-items: center; background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; padding: 10px 14px; border-radius: 6px; margin-bottom: 14px; }
  .spec { background: #0f172a; color: #e2e8f0; padding: 16px; border-radius: 8px; white-space: pre-wrap; }
</style>
