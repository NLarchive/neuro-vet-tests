# Generación de reportes

Aquí se construye el reporte clínico y se prepara la exportación PDF.

## Flujo

- `buildPdfReportContext(...)`: normaliza datos del paciente, agrupa categorías y define el nombre del archivo.
- `buildPdfContent(...)`: genera el HTML del reporte.
- `savePdfReport(...)`: monta el contenido en `#pdf-content` y activa la exportación desde el navegador.

## Consideraciones

- El contenedor `#pdf-content` existe en `index.html` y se usa como área de render oculto.
- La exportación prioriza descarga automática en el cliente y usa impresión como respaldo.
- Si cambias estilos del reporte, revisa también la hoja de estilos de impresión.