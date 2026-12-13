# Gemelo Auditable: `src/shared/schema.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/shared/schema.ts` en la referencia Git `cfbc358` (huella física SHA-256 `87cc5ff84a3cb7babcc47b776a7a9e9d6b11fc376a478205ed9a9502320830ed`). Su estado actual de vigencia es `fresh` y consolida 1 afirmación vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `schema_and_validation` (`L1-L67`)

Dentro de la dimensión `data_models` (schema_and_validation líneas 1-67), Este módulo define el modelo visual de entidades, columnas y relaciones junto con las reglas de validación de identificadores y cardinalidad antes de cualquier escritura en SQLite. La evidencia directa observada en la implementación muestra que validateIdentifier bloquea nombres inválidos o con prefijo _vds_, sqlTypeFor mapea tipos visuales a SQLite y validateRelation comprueba existencia de tablas y columnas.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-57c499b5-b3bc-441c-9c05-68d100c4769d` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `0608dd87a12dc72b9a616a951c76d068f890727732d2f6240a27ec50e56e9037`.

