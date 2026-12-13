# Gemelo Auditable: `tests/schema_and_db.test.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `tests/schema_and_db.test.ts` en la referencia Git `9d21f49` (huella física SHA-256 `1ef4f83c8df3769cbc3d8fab802b4a020bb894ae7a68f68e77e9064cf67661e8`). Su estado actual de vigencia es `fresh` y consolida 2 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `test: creates tables, links relations, inserts rows, and exports programmer spec` (`L5-L47`)

Dentro de la dimensión `test_gaps` (bloque `test: creates tables, links relations, inserts rows, and exports programmer spec` en las líneas 5-47), Proteger el contrato central de extremo a extremo del motor StudioDatabase sin depender de archivos en disco. En cuanto a su contrato de entrada y salida, espera ninguno; instancia StudioDatabase(':memory:') de forma aislada y devuelve aserciones Vitest sobre relación creada, fila insertada, conteo de filas y contenido del Markdown exportado.

Respecto a su lógica e invariantes, Verifica comportamiento real sobre SQLite en memoria (no mocks) cubriendo 4 operaciones encadenadas y cerrando la conexión al final. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios crea y destruye una base SQLite en memoria durante el test. Frente a condiciones de error, no usa try/finally para db.close(), por lo que si falla una aserción intermedia el cierre queda a cargo del GC/proceso de test. La evidencia directa observada confirma que crea clientes y pedidos en StudioDatabase(':memory:'), enlaza 1:N, inserta 'Ana' y valida listRows y exportProgrammerSpec.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-40cde5b9-8be6-4ca2-90ed-1c01ed841f3e` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `fef2e952892754b75d7695ef8fa2dc9a70547507d66814aff45f4153b0988101`.

### `test: rejects invalid identifiers and self-referential same-column relations` (`L49-L58`)

Dentro de la dimensión `test_gaps` (bloque `test: rejects invalid identifiers and self-referential same-column relations` en las líneas 49-58), Asegurar que las guardas de seguridad de identificadores impidan colisionar con tablas internas de metadatos. En cuanto a su contrato de entrada y salida, espera ninguno; usa StudioDatabase(':memory:') y devuelve aserción expect(...).toThrow() de Vitest.

Respecto a su lógica e invariantes, Cubre el rechazo de prefijo _vds_, aunque por ahora no ejercita dentro de este caso una relación autoreferenciada sobre la misma columna pese al nombre del test. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios crea y cierra una base SQLite en memoria. Frente a condiciones de error, ninguna requerida fuera del runner de pruebas. La evidencia directa observada confirma que comprueba que createTable({ name: '_vds_secret', ... }) lanza excepción en StudioDatabase(':memory:').

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-c2281ddb-4805-4ff6-aed4-7a18ed1fb688` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `a75461701df4a73807541c2011f39a8657301b7484303164e65bf31ebb22f3c4`. Como observación de auditoría adicional: Discrepancia menor detectada: el título del test menciona 'self-referential same-column relations', pero el cuerpo solo aserta el rechazo del prefijo '_vds_secret'.

