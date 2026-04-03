# Motor de diagnóstico

El motor transforma las respuestas del usuario en resultados clínicos por categoría y en una urgencia global.

## API principal

- `diagnoseCategory(categoryId, answers)`: ejecuta la lógica de una categoría.
- `collectCategoryResults(answers)`: recopila todos los resultados disponibles.
- `getUrgencyLevel(...)` y `getHighestUrgency(...)`: resuelven la prioridad clínica.
- `getTotalQuestionCount()`: expone el total de preguntas del sistema.

## Objetivo

Los módulos de esta carpeta deben permanecer puros y fáciles de probar.