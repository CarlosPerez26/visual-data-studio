# Gemelo Auditable: `src/ui/App.svelte`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/App.svelte` en la referencia Git `3bba90e` (huella física SHA-256 `19759bd13cba024d6d71cb69f7336000863811458c86db997d4463561fcc1b94`). Su estado actual de vigencia es `fresh` y consolida 5 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `requestJson` (`L15-L22`)

Dentro de la dimensión `contracts` (bloque `requestJson` en las líneas 15-22), Unificar el manejo de respuestas HTTP y errores de API en toda la interfaz Svelte. En cuanto a su contrato de entrada y salida, espera url (string) y parámetro opcional init (RequestInit) y devuelve promise<T> con el cuerpo JSON tipado cuando la respuesta es 2xx.

Respecto a su lógica e invariantes, Si res.json() falla devuelve {} como respaldo; si !res.ok lanza Error priorizando el campo error del servidor. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios realiza petición de red HTTP mediante fetch. Frente a condiciones de error, tolera respuestas no-JSON en errores convirtiéndolas en {} y propagando el código HTTP. La evidencia directa observada confirma que ejecuta fetch(url, init), parsea JSON de forma segura y lanza Error con body.error o HTTP status si !res.ok.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-3f7f0a19-5d58-407a-bdf9-2065353683c9` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `b98a9bcceff9e2fedbe12e4ef521e3a379a69dc81b34f9b8d8a056d831c87bd3`.

### `refresh` (`L24-L47`)

Dentro de la dimensión `capabilities` (bloque `refresh` en las líneas 24-47), Mantener coherente la vista Svelte con StudioDatabase reportando cualquier fallo al usuario. En cuanto a su contrato de entrada y salida, espera ningún parámetro; lee el estado reactivo activeTable y devuelve promise<void> tras actualizar el estado reactivo o poblar errorMsg.

Respecto a su lógica e invariantes, Reinicia errorMsg al iniciar, selecciona la primera tabla si activeTable está vacío y captura excepciones en catch. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios peticiones HTTP GET vía requestJson y mutación de estado reactivo incluyendo errorMsg. Frente a condiciones de error, captura errores en try/catch y asigna el mensaje a errorMsg para mostrar el banner de alerta. La evidencia directa observada confirma que limpia errorMsg, consulta /api/tables, /api/relations, /api/export-spec y filas de activeTable vía requestJson dentro de try/catch.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-a9775f18-a749-462d-8ac5-b9616eb07de8` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `fc08da44d1aceb635429aee3f5ad15c0b760d5ef29d273e1cc77b3d254392cab`.

### `addRow` (`L49-L62`)

Dentro de la dimensión `capabilities` (bloque `addRow` en las líneas 49-62), Persistir un registro capturado en SheetGrid informando si el servidor rechaza la operación. En cuanto a su contrato de entrada y salida, espera data (Record<string, unknown>) con los valores tipados de la fila y devuelve promise<void> al completar la inserción y refresco o capturar el error.

Respecto a su lógica e invariantes, Retorna sin efecto si activeTable está vacío y limpia errorMsg antes de enviar. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios petición HTTP POST vía requestJson, refresco posterior y posible escritura de errorMsg. Frente a condiciones de error, captura errores HTTP o de red en try/catch y los expone en errorMsg. La evidencia directa observada confirma que envía POST /api/tables/:activeTable/rows con requestJson y captura excepciones en errorMsg.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-73a380ec-0717-4b4f-b994-f53d576b877a` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `2d356fdbe5ee22fed20d2f86366fa43b0a9dd0ab2f9c3dd52e6a83892103e1e0`.

### `createRelation` (`L64-L76`)

Dentro de la dimensión `capabilities` (bloque `createRelation` en las líneas 64-76), Conectar RelationCanvas con la API de relaciones mostrando errores de validación referencial en UI. En cuanto a su contrato de entrada y salida, espera rel (Omit<RelationDef, 'id'>) y devuelve promise<void> tras crear la relación y recargar el catálogo.

Respecto a su lógica e invariantes, Limpia errorMsg al inicio, delega la validación en el servidor y recarga el estado completo si tiene éxito. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios petición HTTP POST vía requestJson y actualización reactiva de estado. Frente a condiciones de error, captura errores de validateRelation devueltos por la API y los muestra en errorMsg. La evidencia directa observada confirma que envía POST /api/relations con requestJson y asigna errores a errorMsg.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-1454eab1-eba7-4eea-bc2f-e12eaefb8660` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `22da996cd498a8ed01104b928de99fcfc91cf6e667db89977ff2385ba3ebd6c1`.

### `svelte_template` (`L80-L119`)

Dentro de la dimensión `capabilities` (bloque `svelte_template` en las líneas 80-119), Ofrecer la interfaz por pestañas junto con retroalimentación visible de errores HTTP. En cuanto a su contrato de entrada y salida, espera estados reactivos tab, tables, activeTable, rows, relations, specMarkdown y errorMsg y devuelve estructura DOM declarativa en Svelte 5.

Respecto a su lógica e invariantes, Renderiza el banner de alerta solo cuando errorMsg es truthy y permite cerrarlo limpiando errorMsg. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios actualiza el DOM y dispara acciones de navegación o cierre de alerta. Frente a condiciones de error, expone al usuario el mensaje de error y botón Cerrar para restablecer la vista. La evidencia directa observada confirma que muestra banner role='alert' si errorMsg es no vacío y alterna entre SheetGrid, RelationCanvas y Especificación.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-46780208-e99f-4bd7-b25a-8956ef344c2a` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `284e5e988c9da79c7960ff1ebc7fa2dc88a410f95e7d20890eba56d2a482a7d3`.

