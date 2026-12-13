# Gemelo Auditable: `src/server/db.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/server/db.ts` en la referencia Git `90c9ea5` (huella física SHA-256 `bada8ccee4e5e8bdb2f25a2626d84beac65b405e7c48f76674fb0b454382ec5c`). Su estado actual de vigencia es `fresh` y consolida 4 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `StudioDatabase.initMeta` (`L18-L34`)

Dentro de la dimensión `data_system` (bloque `StudioDatabase.initMeta` en las líneas 18-34), Asegurar que el catálogo visual (_vds_tables y _vds_relations) exista antes de cualquier consulta. En cuanto a su contrato de entrada y salida, espera ningún parámetro externo; utiliza la conexión privada this.db y devuelve void.

Respecto a su lógica e invariantes, Usa CREATE TABLE IF NOT EXISTS de forma idempotente para crear _vds_tables (name PK, label, x, y, columns_json) y _vds_relations. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios ejecuta DDL sobre el archivo SQLite local. Frente a condiciones de error, no captura errores de SQLite; propagaría la excepción si la base estuviera bloqueada o corrupta. La evidencia directa observada confirma que ejecuta CREATE TABLE IF NOT EXISTS para _vds_tables y _vds_relations.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-efdf36fe-a32c-400e-8314-73a27501acc9` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `1198d2943836df0eb596f76b46f3fec893f5d5910b4a0780f0122b8f92ac80d9`.

### `StudioDatabase.createTable` (`L46-L74`)

Dentro de la dimensión `data_system` (bloque `StudioDatabase.createTable` en las líneas 46-74), Traducir la definición visual de una tabla en una tabla SQLite real lista para almacenar filas. En cuanto a su contrato de entrada y salida, espera un objeto con name (string), label opcional, coordenadas x/y opcionales y arreglo columns (ColumnDef[]) y devuelve el objeto TableDef completo normalizado con valores por defecto de etiqueta y posición.

Respecto a su lógica e invariantes, Valida nombre de tabla y cada columna, exige al menos una columna, añade id INTEGER PRIMARY KEY AUTOINCREMENT y ejecuta INSERT OR REPLACE en _vds_tables. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios crea la tabla física en SQLite y escribe su metadata en _vds_tables. Frente a condiciones de error, no envuelve el CREATE TABLE y el INSERT en una transacción explícita; si falla el segundo paso no revierte la tabla creada. La evidencia directa observada confirma que valida identificadores, construye CREATE TABLE IF NOT EXISTS con id autoincremental y persiste en _vds_tables.

Sus dependencias trazadas conectan `src/server/db.ts::StudioDatabase.createTable` → `src/shared/schema.ts::validateIdentifier` (`validates` / `static_reference`).

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-085e0dc0-b625-4127-83f8-8192c748080f` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `81c49b1e70c101af618d85a3abaa5d59ed46b2901ea11666fce9efa738bec546`.

### `StudioDatabase.insertRow` (`L114-L133`)

Dentro de la dimensión `data_system` (bloque `StudioDatabase.insertRow` en las líneas 114-133), Persistir registros ingresados desde la interfaz tipo hoja de cálculo respetando el orden de columnas registradas. En cuanto a su contrato de entrada y salida, espera tableName (string) y data (Record<string, unknown> con los valores de la fila) y devuelve record<string, unknown> con la fila recién insertada leída desde SQLite incluyendo su id generado.

Respecto a su lógica e invariantes, Valida tableName, exige que la tabla exista en _vds_tables, convierte undefined a null y boolean a 1/0, y usa consulta parametrizada (?, ?) para evitar inyección SQL en valores. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios inserta un registro en la tabla SQLite objetivo y ejecuta un SELECT posterior por lastInsertRowid. Frente a condiciones de error, lanza Error si la tabla no está registrada o si SQLite rechaza restricciones NOT NULL. La evidencia directa observada confirma que valida nombre, busca esquema en _vds_tables, convierte booleanos a 0/1 y retorna la fila insertada.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-dbeb3451-8d1b-4d94-99af-1f705ebc10be` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `391c2b4d9a3881b8dfddbc063f83a4e10f1a3ffe162db664ad7ae7db14bbaed9`.

### `StudioDatabase.exportProgrammerSpec` (`L135-L161`)

Dentro de la dimensión `capabilities` (bloque `StudioDatabase.exportProgrammerSpec` en las líneas 135-161), Entregar al usuario no técnico un documento estructurado que pueda compartir con un programador. En cuanto a su contrato de entrada y salida, espera ningún parámetro; lee el catálogo actual desde _vds_tables y _vds_relations y devuelve una cadena Markdown con secciones Entidades (campos, tipos y obligatoriedad) y Relaciones (cardinalidad y descripción).

Respecto a su lógica e invariantes, Siempre incluye ambas secciones y muestra un mensaje explícito cuando todavía no existen relaciones definidas. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios solo lecturas sobre SQLite; no modifica estado. Frente a condiciones de error, no requiere recuperación especial; devuelve Markdown válido incluso con el catálogo vacío. La evidencia directa observada confirma que consulta listTables() y listRelations() y formatea un documento Markdown para programadores.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-3733dae5-b5e6-4d30-a80f-07db72dd2f60` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `1f1cdcbda17e0885de245a9f84ef7b31ca0e6d9d5ebbae4e529020d554387b4a`.

