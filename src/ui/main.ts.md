# Gemelo Auditable: `src/ui/main.ts`

Este documento es una vista proyectada en lenguaje natural a partir del conocimiento canónico registrado para `src/ui/main.ts` en la referencia Git `9d21f49` (huella física SHA-256 `1a2d4982546fa0e2495f18fd9187f77c529ae8c1d5247011014cd92ed18d6405`). Su estado actual de vigencia es `fresh` y consolida 1 afirmación vinculadas al código fuente, por lo que no debe editarse como una fuente de verdad independiente.

## Comprensión y Auditoría por Bloques

### `module_bootstrap` (`L1-L8`)

Dentro de la dimensión `execution_model` (bloque `module_bootstrap` en las líneas 1-8), Inicializar y montar el árbol reactivo de Visual Data Studio sobre el nodo #app del HTML. En cuanto a su contrato de entrada y salida, espera ningún parámetro externo; consulta document.getElementById('app') del navegador y devuelve exporta por defecto la instancia montada de App.

Respecto a su lógica e invariantes, Asume que el elemento #app existe en index.html usando operador non-null (!). Opera bajo un modelo de ejecución `sync`, produciendo como efectos secundarios renderiza y adjunta listeners de Svelte en el DOM dentro de #app. Frente a condiciones de error, no captura error si #app faltara en el DOM; fallaría en tiempo de arranque. La evidencia directa observada confirma que invoca mount(App, { target: document.getElementById('app')! }) y exporta la instancia.

En el plano de auditoría, esta unidad corresponde a la afirmación canónica `clm-b085e592-3f86-4701-aa61-8f6d111e5129` con naturaleza epistémica `direct_evidence` y estado actual `verified`, anclada al bloque mediante el hash SHA-256 `286d1628b4ff6e2f47b8a65d83b24f3cf4a77cd3b519a4680c48d82ddd66f5be`.

