# Pruebas automatizadas

Las pruebas cubren las reglas diagnósticas, los helpers de la UI, el reporte PDF y varios flujos clínicos completos.

## Suites

- `cranial-gait.test.js`: diagnóstico de nervios craneales y marcha.
- `limbs-spine.test.js`: miembros anteriores, posteriores y columna.
- `mental.test.js`: estado mental y encefalopatías.
- `pdf-report.test.js`: contexto y contenido HTML del reporte.
- `ui-helpers.test.js`: helpers de interacción y guías visuales.
- `workflows.test.js`: resultados agregados, urgencia y resumen de respuestas.

## Ejecutar

```bash
npm test
```

## Nota

Cuando agregues un comportamiento nuevo, extiende la suite más cercana al módulo que cambió.