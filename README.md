# NLarchive - Test Neurológico Veterinario

Aplicación web para evaluación neurológica veterinaria estructurada. Organiza el examen por categorías, resume hallazgos, orienta diagnósticos diferenciales y genera reportes listos para guardar desde el navegador.

## Funcionalidades

- Evaluación paso a paso por seis áreas: estado mental, nervios craneales, marcha, miembros anteriores, miembros posteriores y columna.
- Motor diagnóstico modular con reglas por categoría y cálculo de urgencia global.
- Reporte clínico con resumen, razonamiento, diferenciales y exámenes recomendados.
- Exportación PDF totalmente del lado del cliente, con descarga automática cuando el navegador la permite.
- Pruebas automatizadas para diagnóstico, helpers de UI y formato del reporte.

## Estructura del proyecto

- [docs](docs/README.md): material clínico de referencia y notas.
- [scripts](scripts/README.md): aplicación principal y módulos funcionales.
- [tests](tests/README.md): suites de validación del comportamiento.
- [tools](tools/README.md): automatizaciones auxiliares.

## Inicio rápido

1. Instalar dependencias:

	```bash
	npm install
	```

2. Abrir la app con un servidor estático o Live Server sobre `index.html`.
3. Ejecutar pruebas:

	```bash
	npm test
	```

4. Generar imágenes auxiliares, si corresponde:

	```bash
	npm run generate:images
	```

## Flujo de exportación

El reporte PDF se construye desde `scripts/reports/pdf-report.js`. El sistema renderiza el contenido clínico en un contenedor oculto, genera el archivo en el cliente y usa impresión como respaldo cuando el navegador no permite la descarga directa.

## Colaboración

- Mantener los cambios acotados y documentados.
- Ejecutar `npm test` antes de abrir un pull request.
- Actualizar el README del área que cambie cuando se agreguen módulos, datos o automatizaciones nuevas.

## Licencia

Este proyecto está distribuido bajo licencia MIT. Ver [LICENSE](LICENSE).

## Autor

Nicolás Iván Larenas Bustamante
