# Gemelo Auditable: `src/server/db.ts`

> Vista proyectada desde el conocimiento canónico de `new-personal-mcp`. No editar como fuente de verdad independiente.

## Cabecera de Integridad
- **Ruta fuente:** `src/server/db.ts`
- **Git ref:** `06963ce`
- **SHA-256 físico:** `bada8ccee4e5e8bdb2f25a2626d84beac65b405e7c48f76674fb0b454382ec5c`
- **Estado de vigencia:** `fresh`
- **Afirmaciones vinculadas:** 1

## Fichas de Unidades y Afirmaciones

### `StudioDatabase.createTable` (`L44-L74`)
#### Descripción Objetiva
- **Dimensión:** `data_system`
- **Afirmación:** StudioDatabase materializa tablas visuales en SQLite real mediante CREATE TABLE IF NOT EXISTS y registra metadatos en _vds_tables.
- **Evidencia directa:** Valida identificadores, construye DDL SQLite y guarda columnas en _vds_tables.

#### Señales de Auditoría
- **ID canónico:** `clm-45fd7ab8-c75d-445b-ab26-83ac7c57034d`
- **Naturaleza epistémica:** `direct_evidence`
- **Estado:** `verified`
- **SHA-256 bloque:** `692473fb3819ff9dda9245ab478f51dfb66babd97d2ac727e0d2c6ebb41266f2`

