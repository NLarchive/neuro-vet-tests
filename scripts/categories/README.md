# Categorías clínicas

Cada archivo de esta carpeta define una categoría de exploración neurológica y su lógica diagnóstica.

## Categorías

- `mental.js`: estado mental y signos encefálicos.
- `cranial.js`: nervios craneales y reflejos asociados.
- `gait.js`: postura, marcha y ataxias.
- `anterior.js`: miembros anteriores y localización cervicotorácica/periférica.
- `posterior.js`: miembros posteriores, cola, reflejos y región lumbosacra.
- `spine.js`: dolor espinal, segmento medular y signos posturales especiales.
- `index.js`: compone la lista de categorías y exporta los manejadores diagnósticos.

## Convención

Mantén estables los `id` de preguntas y opciones para no romper el estado guardado ni las pruebas.