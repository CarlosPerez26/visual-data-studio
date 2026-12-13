# Gemelo Auditable: `src/ui/App.svelte`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/App.svelte` en la referencia Git `9d21f49` (huella física SHA-256 `4d1556a608dd7871f166b83512e836b5b74389f7f409145391fa362600e84353`). Su estado actual de vigencia es `fresh` y consolida 4 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `refresh` (`L14-L30`)

Dentro de la dimensión `capabilities` (bloque `refresh` en las líneas 14-30), Mantener coherente la vista Svelte con el estado persistido en StudioDatabase. En cuanto a su contrato de entrada y salida, espera ningún parámetro; lee el estado reactivo activeTable y devuelve promise<void> tras actualizar tables, relations, specMarkdown, activeTable y rows.

Respecto a su lógica e invariantes, Selecciona automáticamente la primera tabla si activeTable está vacío y consulta /api/tables/:name/rows solo cuando existe una tabla activa. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios realiza peticiones HTTP GET vía fetch y muta variables de estado reactivo . Frente a condiciones de error, no implementa try/catch ni estado de error visual si la API responde con fallo de red. La evidencia directa observada confirma que ejecuta Promise.all contra /api/tables, /api/relations y /api/export-spec y luego carga filas de activeTable.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-a9775f18-a749-462d-8ac5-b9616eb07de8` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `007527153e87070f92f2008eeed92b2481054dba941bcd700074ad96b5298b3c`.

### `addRow` (`L32-L40`)

Dentro de la dimensión `capabilities` (bloque `addRow` en las líneas 32-40), Persistir un registro capturado en SheetGrid dentro de la tabla seleccionada. En cuanto a su contrato de entrada y salida, espera data (Record<string, unknown>) con los valores tipados de la fila y devuelve promise<void> al completar la inserción y recarga.

Respecto a su lógica e invariantes, Retorna inmediatamente sin efecto si activeTable está vacío. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios petición HTTP POST al servidor y actualización posterior del estado reactivo vía refresh(). Frente a condiciones de error, no valida respuesta HTTP no-2xx ni muestra notificación de error en UI. La evidencia directa observada confirma que hace POST /api/tables/:activeTable/rows con JSON y llama await refresh().

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-73a380ec-0717-4b4f-b994-f53d576b877a` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `d02eae1d57ac0d26b9307f55fe1e053b98abf09e257568cf1308ae5c198c51df`.

### `createRelation` (`L42-L49`)

Dentro de la dimensión `capabilities` (bloque `createRelation` en las líneas 42-49), Conectar la interacción visual de RelationCanvas con la persistencia de relaciones en SQLite. En cuanto a su contrato de entrada y salida, espera rel (Omit<RelationDef, 'id'>) con tabla/columna origen, destino, cardinalidad y descripción y devuelve promise<void> tras crear la relación y recargar tablas, relaciones y especificación.

Respecto a su lógica e invariantes, Delega la validación referencial al backend y fuerza recarga completa para actualizar también export-spec. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios petición HTTP POST a /api/relations y mutación de estado vía refresh(). Frente a condiciones de error, no captura ni muestra mensajes de error devueltos por validateRelation en el servidor. La evidencia directa observada confirma que envía POST /api/relations con Omit<RelationDef, 'id'> y ejecuta refresh().

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-1454eab1-eba7-4eea-bc2f-e12eaefb8660` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `6536072a8cae1cf686c9a3199a4497e77ae0d0361b92c9440ecd46661215ab00`.

### `svelte_template` (`L53-L85`)

Dentro de la dimensión `capabilities` (bloque `svelte_template` en las líneas 53-85), Ofrecer al usuario no técnico una interfaz unificada por pestañas sobre el mismo modelo de datos. En cuanto a su contrato de entrada y salida, espera estado reactivo tab, tables, activeTable, rows, relations y specMarkdown y devuelve estructura DOM declarativa en Svelte 5.

Respecto a su lógica e invariantes, Muestra selector de tablas solo cuando tables.length > 0 y pasa callbacks onAddRow y onCreateRelation a los subcomponentes. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios actualiza el DOM y dispara cambios de pestaña o tabla activa mediante eventos onclick. Frente a condiciones de error, muestra mensaje explícito cuando todavía no hay tablas creadas. La evidencia directa observada confirma que alterna entre SheetGrid, RelationCanvas y bloque <pre> según tab y activeTable.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-46780208-e99f-4bd7-b25a-8956ef344c2a` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `7271ca84a1af47ce170ff61b0050c3f5d1a0d2baaf91bb938a2869bf6eb143c4`.

