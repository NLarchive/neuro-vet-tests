# Helpers compartidos

Contiene utilidades reutilizables entre UI, motor de diagnóstico y reportes.

## Módulos

- `answer-helpers.js`: normalización y ciclo de respuestas.
- `diagnosis-helpers.js`: reglas y objetos de diagnóstico.
- `question-visual-helpers.js`: ayudas visuales y metadatos para prompts/imagenes.
- `report-helpers.js`: datos del paciente, etiquetas y resúmenes clínicos.

## Regla práctica

Preferir funciones pequeñas y sin efectos colaterales para mantener estas utilidades fáciles de probar.