# Revisión completa · versión 3

Revisión de las secciones 2.1, 2.2 y 2.3 del proyecto basado en Kolman y Hill, octava edición.

## Correcciones

- «Restaurar transmisión» recupera la palabra enviada, conserva la entrada, devuelve el contador a cero y confirma la acción por escrito. Se probó con y sin alteraciones, repetidas veces.
- «Reiniciar todo» vuelve al estado inicial; «Reiniciar recorrido» vuelve al primer cálculo sin alterar los datos.
- Los laboratorios siguen la operación de cada ejercicio: codificación matricial, codificación no lineal, peso, paridad, validación de palabras recibidas, conteo por peso o construcción de palabras código. Los ejercicios 9 y 10 ya no agregan un bit a una palabra que ya era recibida; el ejercicio 11 trabaja con el código (2,3).
- La validación distingue la comparación con el envío conocido de la pertenencia al código. Una palabra válida no garantiza ausencia de errores.
- El tema oscuro y los otros cuatro temas mantienen texto y botones legibles. El contraste del texto activo del laboratorio binario se comprobó con una razón mínima de 4.5:1.
- Los reinicios de gráficos recuperan matrices, variantes, cámara y controles. Las entradas vacías o fuera de rango de una matriz se rechazan.
- Los recorridos de transformaciones muestran cada producto y suma antes de añadir el vértice. Se puede elegir cualquier operación del laboratorio en un desplegable. Las curvas también recorren todos sus puntos de muestra.
- «Ver resultado» responde al ejercicio completo y sus incisos, en vez de mostrar sólo la última observación del desarrollo.
- Se completaron enunciados e incisos y se incorporaron figuras originales donde son necesarias para entender el problema.
- Los diez scripts MATLAB tienen nombres válidos (por ejemplo, `seccion_2_1_ML1.m`) y cubren sus casos indicados. Los de clanes enumeran conjuntos maximales de al menos tres vértices.
- Los PDF y la fuente LaTeX se actualizaron para coincidir con los enunciados, desarrollos y respuestas revisados.

## Comprobaciones realizadas

| Comprobación | Resultado |
| --- | --- |
| Ejercicios abiertos y recorridos | 57 de 57 |
| Comprobaciones de interfaz y descargas | 1492 aprobadas |
| Descargas individuales de PDF | 57 de 57 |
| Documentos PDF | 61 válidos; 349 páginas inspeccionadas por límites y extracción |
| PDF general | 118 páginas, 60 marcadores de navegación |
| Comprobaciones matemáticas independientes | 3331 aprobadas |
| Errores de JavaScript durante las pruebas | 0 |
| Temas de color | Verde, azul, violeta, coral y oscuro |
| Vistas | Computadora y celular de 390 px |
| Fuente LaTeX | Compilada con Tectonic; sin caracteres faltantes ni desbordes de línea |
| Enlaces y archivos relativos | Verificados |

Los cálculos independientes comprueban productos escalares de vértices, factores de área, recorridos de grafos por enumeración, el criterio de clanes y aritmética binaria. Los PDF se revisaron también visualmente. Los scripts MATLAB se revisaron en sus dimensiones, fórmulas y casos, pero **no se ejecutaron dentro de MATLAB**, que no está disponible en este entorno.

## Datos originales que siguen pendientes

- **2.3 ML.3:** no se proporcionaron las coordenadas de la casa original de matrixtrans. Se demuestra la conservación del área H; la casa del laboratorio es un reemplazo identificado.
- **2.3 ML.4(d):** no se proporcionó el extremo original de la flecha. Se entrega la fórmula en función de ese punto; la flecha del laboratorio es un reemplazo identificado.
- **2.3 ML.6:** faltan los vértices originales del paralelogramo de planelt. Se entrega el método general y una composición desde una figura de reemplazo identificada.

Estas partes no se presentan como resueltas numéricamente. La inconsistencia de tres/cuatro coordenadas del enunciado 2.1.4 también está señalada.

## Abrir y actualizar

Extrae el nuevo ZIP en una carpeta nueva y abre `index.html`. En la cabecera debe decir **Revisión 3 · Capítulo 2**. Si reemplazas la versión publicada en GitHub, sube todos los archivos y carpetas; después recarga con Ctrl+F5.
