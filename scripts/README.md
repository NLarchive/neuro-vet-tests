# Scripts de la aplicación

La lógica principal de la app vive en esta carpeta. Cada submódulo tiene una responsabilidad concreta para mantener el sistema simple de revisar y de probar.

## Mapa general

- `app.js`: arranque de la UI, navegación y eventos del navegador.
- `categories/`: definición de categorías, preguntas y diagnósticos locales.
- `engine/`: agregación diagnóstica, urgencia y localización de casos.
- `reports/`: construcción y exportación del reporte clínico/PDF.
- `shared/`: helpers reutilizables entre UI, reportes y diagnóstico.
- `state/`: estado central de respuestas y navegación.

## Recomendación

Cuando cambies una regla clínica o una salida visual, actualiza primero el módulo específico y luego sus pruebas asociadas.