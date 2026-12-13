# Gemelo Auditable: `src/ui/RelationCanvas.svelte`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/RelationCanvas.svelte` en la referencia Git `9d21f49` (huella física SHA-256 `4c5a974a9732c3cbd6daa4a7abd3376645a092b8240b3d1549351b5819239ec3`). Su estado actual de vigencia es `fresh` y consolida 2 afirmaciones vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `handleColumnClick` (`L12-L28`)

Dentro de la dimensión `capabilities` (bloque `handleColumnClick` en las líneas 12-28), Traducir dos clics visuales sobre columnas de entidades distintas en una relación formal 1:N. En cuanto a su contrato de entrada y salida, espera tableName (string) y colName (string) de la columna pulsada y devuelve promise<void> tras emitir onCreateRelation si se eligió una tabla destino distinta.

Respecto a su lógica e invariantes, Ignora la creación si origen y destino pertenecen a la misma tabla, reiniciando siempre selectedFrom tras el segundo clic. Opera bajo un modelo de ejecución `async`, produciendo como efectos secundarios muta el estado local selectedFrom e invoca onCreateRelation. Frente a condiciones de error, si el usuario hace clic en la misma tabla, cancela silenciosamente la selección limpiando selectedFrom. La evidencia directa observada confirma que guarda primer clic en selectedFrom; al segundo clic en tabla distinta llama onCreateRelation y limpia selectedFrom.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-0471f470-559f-4e9c-8e53-8c8867815bcf` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `f0090bf84cd6e20b249299a2c2a76240d7288393e53bd73caf7a7148a793cf30`.

### `svelte_template` (`L30-L61`)

Dentro de la dimensión `capabilities` (bloque `svelte_template` en las líneas 30-61), Visualizar las entidades disponibles y permitir enlazarlas con retroalimentación inmediata del origen seleccionado. En cuanto a su contrato de entrada y salida, espera props tables (TableDef[]), relations (RelationDef[]) y estado selectedFrom y devuelve tarjetas interactivas y lista de relaciones en el DOM.

Respecto a su lógica e invariantes, Expone siempre id (PK) además de las columnas definidas en cada entidad para permitir enlaces hacia clave primaria. Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios renderiza nodos en el DOM y enlaza clics hacia handleColumnClick. Frente a condiciones de error, sin lógica de recuperación adicional; si no hay relaciones muestra contador en 0. La evidencia directa observada confirma que muestra guía contextual según selectedFrom, tarjetas por tabla con botón PK id y columnas, y lista de relations.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-8236d40d-6699-433d-a907-0317271176d1` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `49bf3454b700fd55182fc6bec8cd3574d7287c1348e1f316f59f6d14267db7de`.

