# Gemelo Auditable: `src/ui/SheetGrid.svelte`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/SheetGrid.svelte` en la referencia Git `9d21f49` (huella física SHA-256 `10219ddb8b7a688b9b99baa5adc4afe6182196f6885250734cc1dc364e77ba67`). Su estado actual de vigencia es `fresh` y consolida 2 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `submitRow` (`L12-L26`)

Dentro de la dimensión `capabilities` (bloque `submitRow` en las líneas 12-26), Adaptar entradas de texto del usuario en la hoja de cálculo a los tipos declarados en ColumnDef. En cuanto a su contrato de entrada y salida, espera ningún parámetro directo; lee las props table, onAddRow y el estado local draft y devuelve promise<void> tras invocar onAddRow y reiniciar draft a {}.

Respecto a su lógica e invariantes, Convierte vacío a 0 en columnas number, compara 'true'/'1' en boolean y preserva texto en los demás casos. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios invoca el callback padre onAddRow (que escribe en la API) y resetea el estado local draft. Frente a condiciones de error, no valida campos required en el cliente antes de enviar ni preserva el borrador si onAddRow fallara. La evidencia directa observada confirma que convierte draft[col.name] a Number, boolean o string, llama await onAddRow(payload) y limpia draft.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-b65d72d1-6ffc-49e1-b924-8696e72deef5` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `57d6464c8c731a562ffba22a0dd41b5264a554e7d3a4fbf2ab25043d9cc22907`.

### `svelte_template` (`L28-L64`)

Dentro de la dimensión `capabilities` (bloque `svelte_template` en las líneas 28-64), Permitir la lectura y captura tabular amigable sin exponer sintaxis SQL. En cuanto a su contrato de entrada y salida, espera props table (TableDef) y rows (Array<Record<string, unknown>>) y devuelve tabla HTML reactiva en el DOM.

Respecto a su lógica e invariantes, Muestra siempre la columna id en primer lugar y señala campos obligatorios con asterisco en el placeholder. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios actualiza el DOM y vincula entradas de usuario en draft vía bind:value. Frente a condiciones de error, renderiza cadena vacía cuando una celda es null o undefined. La evidencia directa observada confirma que renderiza tabla HTML con columnas de table, filas de rows e inputs vinculados con bind:value a draft.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-4ae0481e-d9d0-435a-95fb-d9e5e35954c9` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `c0be9f2585ffe9816039295d2a7dfbe14a05d1af061f34dc8bbcb2d6fa131eb9`.

