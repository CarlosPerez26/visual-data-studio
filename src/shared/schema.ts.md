# Gemelo Auditable: `src/shared/schema.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/shared/schema.ts` en la referencia Git `90c9ea5` (huella física SHA-256 `87cc5ff84a3cb7babcc47b776a7a9e9d6b11fc376a478205ed9a9502320830ed`). Su estado actual de vigencia es `fresh` y consolida 3 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `validateIdentifier` (`L29-L36`)

Dentro de la dimensión `rules` (bloque `validateIdentifier` en las líneas 29-36), Proteger la frontera de nombres antes de construir DDL o consultas SQL dinámicas. En cuanto a su contrato de entrada y salida, espera dos cadenas obligatorias: name (identificador propuesto) y kind (etiqueta contextual como tabla o columna) y devuelve void cuando el identificador es válido; interrumpe lanzando Error en caso contrario.

Respecto a su lógica e invariantes, Exige que name cumpla ^[a-zA-Z_][a-zA-Z0-9_]{0,63}$ y prohíbe el prefijo _vds_ reservado para metadatos internos. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios ninguno; función pura de validación sin I/O ni mutaciones. Frente a condiciones de error, no implementa valores por defecto ni sanitización automática: falla explícitamente lanzando una excepción descriptiva. La evidencia directa observada confirma que evalúa IDENTIFIER_RE y rechaza prefijo _vds_ lanzando Error.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-cb7d5a66-5ee4-4d56-b236-6ddebcede881` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `99c34a405d16e9fc39e18acc0d77c660b1870918afeaa5df5d158538c7bf1a4d`.

### `sqlTypeFor` (`L38-L49`)

Dentro de la dimensión `data_models` (bloque `sqlTypeFor` en las líneas 38-49), Desacoplar el vocabulario visual de tipos (text, number, boolean, date) del almacenamiento físico en SQLite. En cuanto a su contrato de entrada y salida, espera un valor obligatorio colType de tipo ColumnType y devuelve la cadena del tipo SQLite correspondiente (REAL, INTEGER o TEXT).

Respecto a su lógica e invariantes, Asigna REAL a number, INTEGER a boolean y TEXT tanto a text como a date y al caso por defecto. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios ninguno; función pura sin I/O. Frente a condiciones de error, usa TEXT como rama default ante valores no contemplados en tiempo de compilación. La evidencia directa observada confirma que mapea number->REAL, boolean->INTEGER y text/date->TEXT.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-bc727199-0e14-47cc-b4ef-3ccca54ceace` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `697d2109959e915b682943b433e74ff1914b8b37382ce7bfad6bfafe132003c0`.

### `validateRelation` (`L51-L65`)

Dentro de la dimensión `rules` (bloque `validateRelation` en las líneas 51-65), Garantizar que no se registren enlaces visuales hacia tablas o columnas inexistentes ni bucles sobre la misma columna. En cuanto a su contrato de entrada y salida, espera un objeto rel (Omit<RelationDef, 'id'>) y el arreglo tables (TableDef[]) con el estado actual del catálogo y devuelve void si la relación es consistente; lanza Error específico si incumple alguna regla.

Respecto a su lógica e invariantes, Rechaza fromTable===toTable && fromColumn===toColumn, exige que existan ambas tablas y sus columnas, permitiendo implícitamente 'id' como columna destino aunque no figure en columns. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios ninguno; validación pura en memoria. Frente a condiciones de error, no corrige referencias rotas: aborta con Error indicando la tabla o columna faltante. La evidencia directa observada confirma que impide autoreferencias sobre la misma columna y verifica existencia de tablas y columnas origen/destino.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-34fd2914-d0e9-47d2-8f4a-ecee5e3829d5` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `e2d5d32b1ba272d87056ceb3bf666977707afdf824f821f321e5b20c4078cc54`.

