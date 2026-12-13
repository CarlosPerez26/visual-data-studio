# Gemelo Auditable: `src/server/db.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/server/db.ts` en la referencia Git `cfbc358` (huella física SHA-256 `bada8ccee4e5e8bdb2f25a2626d84beac65b405e7c48f76674fb0b454382ec5c`). Su estado actual de vigencia es `fresh` y consolida 1 afirmación vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `StudioDatabase.createTable` (`L44-L74`)

Dentro de la dimensión `data_system` (StudioDatabase.createTable líneas 44-74), StudioDatabase materializa tablas visuales en SQLite real mediante CREATE TABLE IF NOT EXISTS y registra metadatos en _vds_tables. La evidencia directa observada en la implementación muestra que valida identificadores, construye DDL SQLite y guarda columnas en _vds_tables.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-45fd7ab8-c75d-445b-ab26-83ac7c57034d` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `692473fb3819ff9dda9245ab478f51dfb66babd97d2ac727e0d2c6ebb41266f2`.

