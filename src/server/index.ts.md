# Gemelo Auditable: `src/server/index.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/server/index.ts` en la referencia Git `9d21f49` (huella física SHA-256 `b840ae9796668d4a3d1fdc5bbe50dde0bed4dc57ec8be002396bfa3b0f84ba14`). Su estado actual de vigencia es `fresh` y consolida 3 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `sendJson` (`L7-L15`)

Dentro de la dimensión `contracts` (bloque `sendJson` en las líneas 7-15), Estandarizar todas las respuestas JSON del servidor HTTP hacia la UI Svelte o clientes externos. En cuanto a su contrato de entrada y salida, espera res (http.ServerResponse), status (código numérico HTTP) y payload (cualquier valor serializable) y devuelve void; finaliza la respuesta HTTP escribiendo el JSON en el stream.

Respecto a su lógica e invariantes, Inyecta siempre Content-Type application/json; charset=utf-8 y CORS abierto (*) para GET, POST y OPTIONS. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios escribe cabeceras y cuerpo en el socket HTTP de respuesta. Frente a condiciones de error, no captura errores de JSON.stringify; asume payload serializable. La evidencia directa observada confirma que escribe status code, Content-Type application/json y cabeceras Access-Control-Allow-*.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-e0854987-6d43-4b61-950c-7bed849780e2` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `f920d4258c066508912aaec3af2bac4c3c389abae169df87a7bc19889bb1e401`.

### `readBody` (`L17-L24`)

Dentro de la dimensión `contracts` (bloque `readBody` en las líneas 17-24), Convertir el flujo asíncrono de bytes de Node HTTP en un objeto JSON tipado para los handlers. En cuanto a su contrato de entrada y salida, espera req (http.IncomingMessage) y devuelve una Promise<Record<string, unknown>> con el objeto parseado o {} si el cuerpo está vacío.

Respecto a su lógica e invariantes, Concatena todos los chunks en un Buffer UTF-8, recorta espacios y delega en JSON.parse sin límite máximo de tamaño. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios consume el stream de lectura de la petición HTTP. Frente a condiciones de error, no captura SyntaxError de JSON.parse ni impone timeout/límite de payload; delega el error al catch del router. La evidencia directa observada confirma que acumula chunks del stream req y ejecuta JSON.parse devolviendo {} si viene vacío.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-c8ecee90-b31a-4bf9-8a86-607ca37da0b6` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `1ce01c0a71ab084f63b464e118b4ae87e5108faf476af4f9be81ba83f95277e5`.

### `server` (`L26-L75`)

Dentro de la dimensión `capabilities` (bloque `server` en las líneas 26-75), Actuar como frontera HTTP entre la UI Svelte y el motor SQLite local. En cuanto a su contrato de entrada y salida, espera pares (req, res) de http.IncomingMessage y http.ServerResponse por cada conexión entrante y devuelve void; responde con códigos 200, 201, 204, 400 o 404 vía sendJson.

Respecto a su lógica e invariantes, Normaliza la URL descartando query strings, atiende preflight CORS con 204 y envuelve todo el despacho en try/catch devolviendo 400 ante errores de validación o parseo. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios lee/escribe en SQLite a través de la instancia global db y escribe en el socket HTTP. Frente a condiciones de error, captura cualquier Error lanzado por readBody o StudioDatabase y responde HTTP 400 con { error: message }. La evidencia directa observada confirma que despacha OPTIONS, GET/POST /api/tables, /api/relations, /api/tables/:name/rows y GET /api/export-spec.

Sus dependencias trazadas conectan `src/server/index.ts::server` → `src/server/db.ts::StudioDatabase` (`calls` / `static_reference`).

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-c784d901-0765-4afb-a796-7801f00b5c8f` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `50168e92b05bf6cafd900a48311945f4e6026aea87025664b8eae101adffb6da`.

