# Gemelo Auditable: `src/server/index.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/server/index.ts` en la referencia Git `cfbc358` (huella física SHA-256 `b840ae9796668d4a3d1fdc5bbe50dde0bed4dc57ec8be002396bfa3b0f84ba14`). Su estado actual de vigencia es `fresh` y consolida 1 afirmación vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `http_api_server` (`L1-L82`)

Dentro de la dimensión `contracts` (http_api_server líneas 1-82), El servidor HTTP expone una API REST ligera con CORS habilitado para administrar tablas, relaciones, filas tipo hoja de cálculo y exportación de especificaciones. La evidencia directa observada en la implementación muestra que atiende /api/tables, /api/relations, /api/tables/:name/rows y /api/export-spec delegando la persistencia en StudioDatabase.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-19c3cd26-cbff-4e9f-92a7-f3cb2f3c44a9` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `cf86ab9b4cd8010e0fb60e017426c98b64584153b84bbc7be81d48f70530e66f`.

