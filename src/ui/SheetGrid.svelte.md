# Gemelo Auditable: `src/ui/SheetGrid.svelte`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/SheetGrid.svelte` en la referencia Git `cfbc358` (huella física SHA-256 `10219ddb8b7a688b9b99baa5adc4afe6182196f6885250734cc1dc364e77ba67`). Su estado actual de vigencia es `fresh` y consolida 1 afirmación vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `SheetGrid` (`L1-L65`)

Dentro de la dimensión `capabilities` (SheetGrid líneas 1-65), El componente SheetGrid renderiza una tabla como hoja de cálculo con fila inferior interactiva para capturar nuevos registros sin escribir SQL. La evidencia directa observada en la implementación muestra que convierte valores de entrada según el tipo de cada columna y dispara onAddRow al confirmar.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-5523350e-0ff6-4866-ab59-5ca3252644a8` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `74b2aaf7fbf42420cc60bf7e5e79d5017c90811c5cbd953080ec82d2f5cdf5c4`.

