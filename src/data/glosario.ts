/**
 * Catálogo local del glosario. Se utiliza cuando Firestore no está configurado o
 * la colección está vacía, y sirve como semilla para poblar la colección `glosario`.
 *
 * Cada término tiene un resumen de una línea (vista compacta) y una definición
 * completa con su simbología (vista desplegada).
 */
import type { NumeroUnidad } from './temario';

export interface EntradaSimbologia {
  /** Notación con la sintaxis de subíndices _{ } y superíndices ^{ }. */
  simbolo: string;
  significado: string;
}

export interface TerminoGlosario {
  id: string;
  termino: string;
  resumen: string;
  definicion: string;
  unidad: NumeroUnidad;
  seccion: string;
  /** Notación principal asociada al término. */
  simbolo?: string;
  simbologia?: EntradaSimbologia[];
}

export const GLOSARIO_LOCAL: TerminoGlosario[] = [
  // Unidad I
  {
    id: 'inferencia-estadistica',
    termino: 'Inferencia estadística',
    resumen: 'Obtener conclusiones sobre una población a partir de una muestra.',
    definicion:
      'Conjunto de métodos que permiten generalizar a toda la población lo observado en una muestra, cuantificando la incertidumbre mediante probabilidades. Sus herramientas principales son la estimación (puntual o por intervalo) y la prueba de hipótesis.',
    unidad: 1,
    seccion: '1.1',
  },
  {
    id: 'parametro',
    termino: 'Parámetro',
    resumen: 'Valor numérico que describe a la población.',
    definicion:
      'Medida que caracteriza a la población completa. Es un valor fijo pero generalmente desconocido, por lo que se estima con estadísticos calculados en la muestra.',
    unidad: 1,
    seccion: '1.1',
    simbologia: [
      { simbolo: 'μ', significado: 'Media poblacional.' },
      { simbolo: 'σ^{2}', significado: 'Varianza poblacional.' },
      { simbolo: 'p', significado: 'Proporción poblacional.' },
    ],
  },
  {
    id: 'estadistico',
    termino: 'Estadístico',
    resumen: 'Valor calculado con los datos de la muestra.',
    definicion:
      'Función de las observaciones muestrales que no depende de parámetros desconocidos. Su valor cambia de una muestra a otra, por lo que tiene su propia distribución de probabilidad, llamada distribución muestral.',
    unidad: 1,
    seccion: '1.1',
    simbologia: [
      { simbolo: 'x̄', significado: 'Media muestral; estima a μ.' },
      { simbolo: 's^{2}', significado: 'Varianza muestral; estima a σ².' },
      { simbolo: 'p̂', significado: 'Proporción muestral; estima a p.' },
    ],
  },
  {
    id: 'estimacion-puntual',
    termino: 'Estimación puntual',
    resumen: 'Un solo valor que aproxima a un parámetro.',
    definicion:
      'Uso de un único número, calculado con la muestra, como aproximación del parámetro; por ejemplo, x̄ estima a μ. Por sí sola no indica qué tan precisa es la aproximación.',
    unidad: 1,
    seccion: '1.1.1',
    simbolo: 'θ̂',
    simbologia: [
      { simbolo: 'θ', significado: 'Parámetro genérico (theta).' },
      { simbolo: 'θ̂', significado: 'Estimador de θ; el acento circunflejo indica "estimado".' },
    ],
  },
  {
    id: 'estimacion-intervalo',
    termino: 'Estimación por intervalo',
    resumen: 'Rango de valores que probablemente contiene al parámetro.',
    definicion:
      'Intervalo construido con la muestra de forma que, con una probabilidad 1 − α fijada de antemano, contenga al parámetro. Su amplitud refleja la precisión de la estimación: un intervalo angosto es más preciso.',
    unidad: 1,
    seccion: '1.1.2',
  },
  {
    id: 'nivel-confianza',
    termino: 'Nivel de confianza',
    resumen: 'Proporción de intervalos que contendrían al parámetro.',
    definicion:
      'Probabilidad 1 − α asociada al procedimiento: si se repitiera el muestreo muchas veces, esa proporción de los intervalos construidos contendría al parámetro verdadero. Los valores habituales son 90%, 95% y 99%; a mayor confianza, intervalo más amplio.',
    unidad: 1,
    seccion: '1.1.2',
    simbolo: '1 − α',
    simbologia: [
      { simbolo: '1 − α', significado: 'Nivel de confianza, por ejemplo 0.95.' },
      { simbolo: 'α', significado: 'Probabilidad de que el intervalo no contenga al parámetro.' },
    ],
  },
  {
    id: 'margen-error',
    termino: 'Margen de error',
    resumen: 'Semiamplitud del intervalo de confianza.',
    definicion:
      'Distancia entre el estimador puntual y cada límite de un intervalo simétrico. Se obtiene multiplicando el valor crítico por el error estándar y disminuye al aumentar el tamaño de muestra.',
    unidad: 1,
    seccion: '1.1.2',
    simbolo: 'E',
    simbologia: [
      { simbolo: 'E = z_{α/2} · σ/√n', significado: 'Margen de error para la media.' },
      { simbolo: 'z_{α/2}', significado: 'Valor crítico de la normal estándar.' },
      { simbolo: 'σ/√n', significado: 'Error estándar de la media.' },
    ],
  },
  {
    id: 'prueba-hipotesis',
    termino: 'Prueba de hipótesis',
    resumen: 'Procedimiento para decidir si se rechaza una afirmación sobre un parámetro.',
    definicion:
      'Método que contrasta una hipótesis nula H₀ con una alternativa H₁ mediante un estadístico de prueba. Si el estadístico cae en la región de rechazo, o si el valor p es menor que α, se rechaza H₀.',
    unidad: 1,
    seccion: '1.1.3',
  },
  {
    id: 'hipotesis-nula',
    termino: 'Hipótesis nula',
    resumen: 'Afirmación que se supone cierta hasta tener evidencia en contra.',
    definicion:
      'Hipótesis que se somete a prueba; generalmente expresa igualdad o ausencia de efecto. Solo se rechaza cuando los datos son suficientemente incompatibles con ella.',
    unidad: 1,
    seccion: '1.1.3',
    simbolo: 'H_{0}',
    simbologia: [
      { simbolo: 'H_{0}: μ = μ_{0}', significado: 'Ejemplo: la media poblacional es igual al valor μ₀.' },
      { simbolo: 'μ_{0}', significado: 'Valor hipotético del parámetro.' },
    ],
  },
  {
    id: 'hipotesis-alternativa',
    termino: 'Hipótesis alternativa',
    resumen: 'Afirmación que se acepta cuando se rechaza H₀.',
    definicion: 'Hipótesis que contradice a H₀. Su forma determina si la prueba es bilateral o de una cola.',
    unidad: 1,
    seccion: '1.1.3',
    simbolo: 'H_{1}',
    simbologia: [
      { simbolo: 'μ ≠ μ_{0}', significado: 'Prueba bilateral: la región de rechazo está en ambas colas.' },
      { simbolo: 'μ < μ_{0}', significado: 'Prueba de cola izquierda.' },
      { simbolo: 'μ > μ_{0}', significado: 'Prueba de cola derecha.' },
    ],
  },
  {
    id: 'nivel-significancia',
    termino: 'Nivel de significancia',
    resumen: 'Probabilidad máxima aceptada de cometer un error tipo I.',
    definicion:
      'Valor que fija el investigador antes de la prueba y que determina el tamaño de la región de rechazo. Los valores habituales son 0.10, 0.05 y 0.01.',
    unidad: 1,
    seccion: '1.1.3',
    simbolo: 'α',
    simbologia: [
      { simbolo: 'α', significado: 'Nivel de significancia (alfa).' },
      { simbolo: 'α/2', significado: 'Área de cada cola en una prueba bilateral.' },
    ],
  },
  {
    id: 'error-tipo-i',
    termino: 'Error tipo I',
    resumen: 'Rechazar H₀ cuando es verdadera.',
    definicion: 'Conclusión errónea de rechazar una hipótesis nula verdadera. Su probabilidad es α y la controla el investigador.',
    unidad: 1,
    seccion: '1.1.3',
    simbologia: [{ simbolo: 'α = P(error tipo I)', significado: 'Probabilidad de cometer este error.' }],
  },
  {
    id: 'error-tipo-ii',
    termino: 'Error tipo II',
    resumen: 'No rechazar H₀ cuando es falsa.',
    definicion:
      'Conclusión errónea de conservar una hipótesis nula falsa. Su probabilidad disminuye al aumentar el tamaño de muestra.',
    unidad: 1,
    seccion: '1.1.3',
    simbolo: 'β',
    simbologia: [
      { simbolo: 'β', significado: 'Probabilidad de cometer un error tipo II (beta).' },
      { simbolo: '1 − β', significado: 'Potencia: probabilidad de detectar que H₀ es falsa.' },
    ],
  },
  {
    id: 'valor-p',
    termino: 'Valor p',
    resumen: 'Probabilidad de un resultado tan extremo como el observado si H₀ fuera cierta.',
    definicion:
      'Mide la compatibilidad de los datos con H₀: un valor p pequeño es evidencia en contra de H₀. Regla de decisión: se rechaza H₀ si p < α. No es la probabilidad de que H₀ sea verdadera.',
    unidad: 1,
    seccion: '1.1.3',
    simbolo: 'p',
  },
  {
    id: 'region-rechazo',
    termino: 'Región de rechazo',
    resumen: 'Valores del estadístico que llevan a rechazar H₀.',
    definicion:
      'Conjunto de valores del estadístico de prueba cuya probabilidad total bajo H₀ es α. Sus límites son los valores críticos; en una prueba bilateral se reparte en ambas colas.',
    unidad: 1,
    seccion: '1.1.3',
    simbologia: [
      { simbolo: 'z_{α}', significado: 'Valor crítico de una prueba de cola derecha.' },
      { simbolo: '±z_{α/2}', significado: 'Valores críticos de una prueba bilateral.' },
    ],
  },
  {
    id: 'error-estandar',
    termino: 'Error estándar',
    resumen: 'Desviación estándar de un estimador.',
    definicion:
      'Mide cuánto varía un estimador de una muestra a otra. Para la media muestral es σ/√n: al cuadruplicar el tamaño de muestra, el error estándar se reduce a la mitad.',
    unidad: 1,
    seccion: '1.2',
    simbolo: 'σ_{x̄}',
    simbologia: [
      { simbolo: 'σ_{x̄} = σ/√n', significado: 'Error estándar de la media muestral.' },
      { simbolo: 'n', significado: 'Tamaño de muestra.' },
    ],
  },
  {
    id: 'estimador-insesgado',
    termino: 'Estimador insesgado',
    resumen: 'Estimador cuyo promedio coincide con el parámetro.',
    definicion:
      'Estimador que no sobreestima ni subestima sistemáticamente al parámetro. La media muestral y la varianza muestral con divisor n − 1 son insesgadas.',
    unidad: 1,
    seccion: '1.2',
    simbologia: [{ simbolo: 'E(θ̂) = θ', significado: 'El valor esperado del estimador es igual al parámetro.' }],
  },
  {
    id: 'eficiencia',
    termino: 'Eficiencia',
    resumen: 'Entre estimadores insesgados, el de menor varianza.',
    definicion:
      'Criterio para comparar estimadores insesgados de un mismo parámetro: es más eficiente el de menor varianza, porque sus estimaciones se concentran más cerca del valor verdadero.',
    unidad: 1,
    seccion: '1.2',
  },
  {
    id: 'consistencia',
    termino: 'Consistencia',
    resumen: 'El estimador se acerca al parámetro al crecer la muestra.',
    definicion:
      'Propiedad de un estimador cuya probabilidad de estar arbitrariamente cerca del parámetro tiende a uno cuando el tamaño de muestra aumenta.',
    unidad: 1,
    seccion: '1.2',
  },
  {
    id: 'teorema-limite-central',
    termino: 'Teorema del límite central',
    resumen: 'Con muestras grandes, x̄ se distribuye aproximadamente normal.',
    definicion:
      'Si n es suficientemente grande (regla práctica n ≥ 30), la media muestral tiene distribución aproximadamente normal, sin importar la forma de la población. Justifica el uso de z en la inferencia sobre la media.',
    unidad: 1,
    seccion: '1.3.1',
    simbologia: [
      { simbolo: 'μ', significado: 'Media de la distribución de x̄.' },
      { simbolo: 'σ^{2}/n', significado: 'Varianza de la distribución de x̄.' },
    ],
  },
  {
    id: 'distribucion-t',
    termino: 'Distribución t de Student',
    resumen: 'Distribución usada con σ desconocida y muestras pequeñas.',
    definicion:
      'Distribución del estadístico t = (x̄ − μ)/(s/√n) cuando la población es normal y σ se estima con s. Es simétrica como la normal, pero con colas más pesadas; se parece más a la normal conforme aumentan los grados de libertad.',
    unidad: 1,
    seccion: '1.3.2',
    simbolo: 't_{ν}',
    simbologia: [
      { simbolo: 't_{α/2, ν}', significado: 'Valor crítico con área α/2 a la derecha.' },
      { simbolo: 'ν = n − 1', significado: 'Grados de libertad.' },
      { simbolo: 's', significado: 'Desviación estándar muestral.' },
    ],
  },
  {
    id: 'grados-libertad',
    termino: 'Grados de libertad',
    resumen: 'Cantidad de valores que pueden variar libremente.',
    definicion:
      'Número de observaciones independientes disponibles tras imponer restricciones. Al calcular s² con la media muestral se pierde un grado, por eso ν = n − 1. Determina la forma de las distribuciones t, χ² y F.',
    unidad: 1,
    seccion: '1.3.2',
    simbolo: 'ν',
    simbologia: [{ simbolo: 'ν', significado: 'Grados de libertad (letra griega nu).' }],
  },
  {
    id: 'distribucion-ji-cuadrada',
    termino: 'Distribución ji-cuadrada',
    resumen: 'Distribución de valores positivos usada para varianzas y frecuencias.',
    definicion:
      'Distribución de (n − 1)s²/σ² cuando la muestra proviene de una población normal. También es la referencia de las pruebas de bondad de ajuste e independencia. Es asimétrica a la derecha.',
    unidad: 1,
    seccion: '1.5',
    simbolo: 'χ^{2}_{ν}',
    simbologia: [
      { simbolo: 'χ^{2}_{α/2}', significado: 'Valor con área α/2 a su derecha.' },
      { simbolo: 'χ^{2}_{1−α/2}', significado: 'Valor con área α/2 a su izquierda.' },
    ],
  },
  {
    id: 'varianza-combinada',
    termino: 'Varianza combinada',
    resumen: 'Varianza común estimada a partir de dos muestras.',
    definicion:
      'Promedio ponderado de las varianzas muestrales cuando se supone que ambas poblaciones tienen la misma varianza. Cada varianza pesa según sus grados de libertad.',
    unidad: 1,
    seccion: '1.6.2',
    simbolo: 's^{2}_{p}',
    simbologia: [
      { simbolo: 's^{2}_{p} = [(n_{1} − 1)s^{2}_{1} + (n_{2} − 1)s^{2}_{2}]/(n_{1} + n_{2} − 2)', significado: 'Fórmula.' },
      { simbolo: 'n_{1}, n_{2}', significado: 'Tamaños de las muestras.' },
      { simbolo: 's^{2}_{1}, s^{2}_{2}', significado: 'Varianzas muestrales.' },
    ],
  },
  {
    id: 'aproximacion-welch',
    termino: 'Aproximación de Welch-Satterthwaite',
    resumen: 'Grados de libertad para dos muestras con varianzas distintas.',
    definicion:
      'Fórmula que aproxima los grados de libertad de la prueba t de dos muestras cuando no se supone igualdad de varianzas. El resultado se redondea hacia abajo.',
    unidad: 1,
    seccion: '1.6.2',
    simbologia: [{ simbolo: 'ν', significado: 'Grados de libertad aproximados.' }],
  },
  {
    id: 'distribucion-f',
    termino: 'Distribución F',
    resumen: 'Cociente de dos varianzas; se usa para compararlas y en ANOVA.',
    definicion:
      'Distribución del cociente de dos variables ji-cuadrada independientes divididas entre sus grados de libertad. Se emplea para comparar dos varianzas (F = s₁²/s₂²) y en el análisis de varianza.',
    unidad: 1,
    seccion: '1.8',
    simbolo: 'F_{ν₁, ν₂}',
    simbologia: [
      { simbolo: 'ν_{1}', significado: 'Grados de libertad del numerador.' },
      { simbolo: 'ν_{2}', significado: 'Grados de libertad del denominador.' },
      { simbolo: 'f_{α}(ν_{1}, ν_{2})', significado: 'Valor crítico con área α a la derecha.' },
    ],
  },
  {
    id: 'muestras-pareadas',
    termino: 'Muestras pareadas',
    resumen: 'Pares de observaciones tomadas sobre la misma unidad.',
    definicion:
      'Observaciones relacionadas, como mediciones antes y después sobre el mismo sujeto. El análisis se hace sobre las diferencias de cada par, lo que elimina la variabilidad entre unidades.',
    unidad: 1,
    seccion: '1.9',
    simbolo: 'd̄',
    simbologia: [
      { simbolo: 'd_{i} = x_{1i} − x_{2i}', significado: 'Diferencia del par i.' },
      { simbolo: 'd̄', significado: 'Media de las diferencias.' },
      { simbolo: 's_{d}', significado: 'Desviación estándar de las diferencias.' },
    ],
  },
  // Unidad II
  {
    id: 'regresion-lineal-simple',
    termino: 'Regresión lineal simple',
    resumen: 'Modelo de una recta que relaciona dos variables.',
    definicion:
      'Modelo que describe cómo cambia en promedio la respuesta Y al variar una variable independiente x. Se estima con la recta ŷ = b₀ + b₁x.',
    unidad: 2,
    seccion: '2.1',
    simbologia: [
      { simbolo: 'Y = β_{0} + β_{1}x + ε', significado: 'Modelo poblacional.' },
      { simbolo: 'β_{0}, β_{1}', significado: 'Intercepto y pendiente poblacionales.' },
      { simbolo: 'ε', significado: 'Error aleatorio (épsilon).' },
      { simbolo: 'ŷ', significado: 'Valor estimado de la respuesta.' },
    ],
  },
  {
    id: 'minimos-cuadrados',
    termino: 'Método de mínimos cuadrados',
    resumen: 'Criterio que minimiza la suma de residuales al cuadrado.',
    definicion:
      'Método que elige los coeficientes de la recta de modo que la suma de los cuadrados de los residuales sea mínima.',
    unidad: 2,
    seccion: '2.1',
    simbologia: [
      { simbolo: 'b_{1} = S_{xy}/S_{xx}', significado: 'Pendiente estimada.' },
      { simbolo: 'b_{0} = ȳ − b_{1}x̄', significado: 'Intercepto estimado.' },
      { simbolo: 'S_{xx} = Σ(x_{i} − x̄)^{2}', significado: 'Suma de cuadrados de x.' },
      { simbolo: 'S_{xy} = Σ(x_{i} − x̄)(y_{i} − ȳ)', significado: 'Suma de productos cruzados.' },
    ],
  },
  {
    id: 'residual',
    termino: 'Residual',
    resumen: 'Diferencia entre el valor observado y el estimado.',
    definicion:
      'Un residual positivo indica que el modelo subestimó la observación. Los residuales se usan para verificar los supuestos del modelo.',
    unidad: 2,
    seccion: '2.1',
    simbolo: 'e_{i}',
    simbologia: [{ simbolo: 'e_{i} = y_{i} − ŷ_{i}', significado: 'Residual de la observación i.' }],
  },
  {
    id: 'suma-cuadrados-error',
    termino: 'Suma de cuadrados del error',
    resumen: 'Variabilidad que el modelo no explica.',
    definicion:
      'Suma de los residuales al cuadrado. Dividida entre sus grados de libertad estima la varianza del error.',
    unidad: 2,
    seccion: '2.1.1',
    simbolo: 'SSE',
    simbologia: [
      { simbolo: 'SST = SSR + SSE', significado: 'Variabilidad total = explicada + no explicada.' },
      { simbolo: 's^{2} = SSE/(n − 2)', significado: 'Varianza estimada del error.' },
    ],
  },
  {
    id: 'coeficiente-correlacion',
    termino: 'Coeficiente de correlación de Pearson',
    resumen: 'Fuerza y dirección de la relación lineal, entre −1 y 1.',
    definicion:
      'Valores cercanos a ±1 indican una relación lineal fuerte; cercanos a 0, débil. El signo indica si la relación es creciente o decreciente. Una correlación alta no implica causalidad.',
    unidad: 2,
    seccion: '2.2',
    simbolo: 'r',
    simbologia: [
      { simbolo: 'r = S_{xy}/√(S_{xx}S_{yy})', significado: 'Coeficiente muestral.' },
      { simbolo: 'ρ', significado: 'Coeficiente poblacional (rho).' },
    ],
  },
  {
    id: 'coeficiente-determinacion',
    termino: 'Coeficiente de determinación',
    resumen: 'Proporción de la variabilidad explicada por el modelo.',
    definicion: 'Toma valores entre 0 y 1. Por ejemplo, R² = 0.85 indica que el modelo explica el 85% de la variabilidad de la respuesta.',
    unidad: 2,
    seccion: '2.2',
    simbolo: 'R^{2}',
    simbologia: [{ simbolo: 'R^{2} = SSR/SST = 1 − SSE/SST', significado: 'Fórmula.' }],
  },
  {
    id: 'intervalo-prediccion',
    termino: 'Intervalo de predicción',
    resumen: 'Intervalo para una observación futura.',
    definicion:
      'Intervalo que contiene, con cierta confianza, una nueva observación en x₀. Es más amplio que el intervalo para la respuesta media porque incluye la variabilidad del error individual.',
    unidad: 2,
    seccion: '2.3',
    simbologia: [
      { simbolo: 'x_{0}', significado: 'Valor de x en el que se predice.' },
      { simbolo: 'ŷ_{0}', significado: 'Estimación del modelo en x₀.' },
    ],
  },
  {
    id: 'inferencia-pendiente',
    termino: 'Inferencia sobre la pendiente',
    resumen: 'Prueba de si existe relación lineal entre x e y.',
    definicion: 'Se prueba H₀: β₁ = 0. Rechazarla indica que x aporta información para predecir y.',
    unidad: 2,
    seccion: '2.3.1',
    simbolo: 'β_{1}',
    simbologia: [
      { simbolo: 't = b_{1}/(s/√S_{xx})', significado: 'Estadístico de prueba.' },
      { simbolo: 'ν = n − 2', significado: 'Grados de libertad.' },
    ],
  },
  {
    id: 'normalidad-error',
    termino: 'Normalidad del error',
    resumen: 'Supuesto de que los errores siguen una distribución normal.',
    definicion:
      'Los errores del modelo deben ser normales, con media cero y varianza constante. Se verifica aplicando una prueba de normalidad, como Anderson-Darling, a los residuales.',
    unidad: 2,
    seccion: '2.4',
  },
  // Unidad III
  {
    id: 'regresion-multiple',
    termino: 'Regresión lineal múltiple',
    resumen: 'Modelo con varias variables independientes.',
    definicion:
      'Cada coeficiente representa el cambio esperado en la respuesta por unidad de su variable, manteniendo constantes las demás.',
    unidad: 3,
    seccion: '3.1',
    simbologia: [
      { simbolo: 'Y = β_{0} + β_{1}x_{1} + … + β_{k}x_{k} + ε', significado: 'Modelo.' },
      { simbolo: 'k', significado: 'Número de variables independientes.' },
      { simbolo: 'β_{j}', significado: 'Coeficiente de la variable x_j.' },
    ],
  },
  {
    id: 'r2-ajustado',
    termino: 'Coeficiente de determinación ajustado',
    resumen: 'R² corregido por el número de variables.',
    definicion:
      'A diferencia de R², puede disminuir al agregar variables poco útiles, por lo que permite comparar modelos con distinto número de predictores.',
    unidad: 3,
    seccion: '3.2',
    simbolo: 'R^{2}_{aj}',
    simbologia: [{ simbolo: 'R^{2}_{aj} = 1 − (1 − R^{2})(n − 1)/(n − k − 1)', significado: 'Fórmula.' }],
  },
  {
    id: 'matriz-diseno',
    termino: 'Matriz de diseño',
    resumen: 'Matriz con una columna de unos y los datos de las variables.',
    definicion:
      'Matriz de n filas y k + 1 columnas: la primera columna es de unos (intercepto) y las siguientes contienen los valores de cada variable independiente.',
    unidad: 3,
    seccion: '3.3',
    simbolo: 'X',
    simbologia: [
      { simbolo: 'y = Xβ + ε', significado: 'Modelo en notación matricial.' },
      { simbolo: 'y', significado: 'Vector de respuestas.' },
      { simbolo: 'β', significado: 'Vector de coeficientes.' },
    ],
  },
  {
    id: 'ecuaciones-normales',
    termino: 'Ecuaciones normales',
    resumen: 'Sistema cuya solución da los coeficientes de mínimos cuadrados.',
    definicion: 'Su solución existe si la matriz XᵀX es invertible.',
    unidad: 3,
    seccion: '3.3',
    simbologia: [
      { simbolo: '(X^{T}X)β = X^{T}y', significado: 'Sistema de ecuaciones normales.' },
      { simbolo: 'β̂ = (X^{T}X)^{−1}X^{T}y', significado: 'Solución: coeficientes estimados.' },
      { simbolo: 'X^{T}', significado: 'Transpuesta de X.' },
    ],
  },
  {
    id: 'matriz-varianzas-covarianzas',
    termino: 'Matriz de varianzas y covarianzas',
    resumen: 'Varianzas y covarianzas de los coeficientes estimados.',
    definicion:
      'La diagonal contiene las varianzas de los coeficientes (su raíz es el error estándar) y los elementos fuera de la diagonal, las covarianzas entre ellos.',
    unidad: 3,
    seccion: '3.4',
    simbolo: 's^{2}(X^{T}X)^{−1}',
    simbologia: [{ simbolo: 'c_{jj}', significado: 'Elemento j de la diagonal de (XᵀX)⁻¹.' }],
  },
  {
    id: 'multicolinealidad',
    termino: 'Multicolinealidad',
    resumen: 'Correlación fuerte entre variables independientes.',
    definicion:
      'Cuando las variables independientes están muy relacionadas entre sí, XᵀX se vuelve casi singular: los coeficientes son inestables y sus errores estándar aumentan.',
    unidad: 3,
    seccion: '3.5',
  },
  {
    id: 'prueba-global-f',
    termino: 'Prueba global de significancia',
    resumen: 'Prueba de si el modelo en conjunto es útil.',
    definicion: 'Rechazar H₀ indica que al menos una variable independiente contribuye a explicar la respuesta.',
    unidad: 3,
    seccion: '3.5',
    simbologia: [
      { simbolo: 'H_{0}: β_{1} = … = β_{k} = 0', significado: 'Hipótesis nula.' },
      { simbolo: 'F = (SSR/k)/(SSE/(n − k − 1))', significado: 'Estadístico de prueba.' },
    ],
  },
  // Unidad IV
  {
    id: 'tabla-contingencia',
    termino: 'Tabla de contingencia',
    resumen: 'Tabla de frecuencias de dos variables categóricas.',
    definicion: 'Arreglo en el que cada celda contiene el número de observaciones con una combinación de categorías.',
    unidad: 4,
    seccion: '4.1',
    simbologia: [
      { simbolo: 'o_{ij}', significado: 'Frecuencia observada en la fila i, columna j.' },
      { simbolo: 'r × c', significado: 'Número de filas por número de columnas.' },
    ],
  },
  {
    id: 'probabilidad-condicional',
    termino: 'Probabilidad condicional',
    resumen: 'Probabilidad de un evento sabiendo que ocurrió otro.',
    definicion:
      'En una tabla de contingencia se obtiene dividiendo la frecuencia de la celda entre el total de la fila o columna que se condiciona.',
    unidad: 4,
    seccion: '4.1.1',
    simbologia: [{ simbolo: 'P(A | B) = P(A ∩ B)/P(B)', significado: 'Probabilidad de A dado B.' }],
  },
  {
    id: 'frecuencia-esperada',
    termino: 'Frecuencia esperada',
    resumen: 'Frecuencia que se esperaría si H₀ fuera cierta.',
    definicion: 'Se recomienda que cada frecuencia esperada sea al menos 5 para que la aproximación ji-cuadrada sea válida.',
    unidad: 4,
    seccion: '4.2.1',
    simbolo: 'e_{i}',
    simbologia: [
      { simbolo: 'e_{i} = n·p_{i}', significado: 'En bondad de ajuste.' },
      { simbolo: 'e_{ij} = (total fila i)(total columna j)/n', significado: 'En tablas de contingencia.' },
    ],
  },
  {
    id: 'bondad-ajuste',
    termino: 'Prueba de bondad de ajuste',
    resumen: 'Prueba de si los datos siguen una distribución teórica.',
    definicion: 'Compara las frecuencias observadas con las esperadas bajo la distribución propuesta.',
    unidad: 4,
    seccion: '4.2.1',
    simbologia: [
      { simbolo: 'χ^{2} = Σ(o_{i} − e_{i})^{2}/e_{i}', significado: 'Estadístico de prueba.' },
      { simbolo: 'ν = k − 1 − m', significado: 'k categorías y m parámetros estimados.' },
    ],
  },
  {
    id: 'prueba-independencia',
    termino: 'Prueba de independencia',
    resumen: 'Prueba de si dos variables categóricas están relacionadas.',
    definicion: 'Prueba ji-cuadrada sobre una tabla de contingencia. Rechazar H₀ indica asociación entre las variables.',
    unidad: 4,
    seccion: '4.2.2',
    simbologia: [{ simbolo: 'ν = (r − 1)(c − 1)', significado: 'Grados de libertad.' }],
  },
  {
    id: 'kolmogorov-smirnov',
    termino: 'Prueba de Kolmogorov-Smirnov',
    resumen: 'Prueba de ajuste basada en la mayor distancia entre distribuciones.',
    definicion: 'Valores grandes de D indican que los datos no se ajustan a la distribución teórica.',
    unidad: 4,
    seccion: '4.2.3',
    simbolo: 'D',
    simbologia: [
      { simbolo: 'D = máx |F_{n}(x) − F_{0}(x)|', significado: 'Estadístico de prueba.' },
      { simbolo: 'F_{n}(x)', significado: 'Distribución empírica de la muestra.' },
      { simbolo: 'F_{0}(x)', significado: 'Distribución teórica.' },
    ],
  },
  {
    id: 'anderson-darling',
    termino: 'Prueba de Anderson-Darling',
    resumen: 'Prueba de normalidad sensible a las colas.',
    definicion: 'Da mayor peso a las colas de la distribución. Valores grandes de A² indican desviación de la normalidad.',
    unidad: 4,
    seccion: '4.2.4',
    simbolo: 'A^{2}',
  },
  {
    id: 'shapiro-wilk',
    termino: 'Prueba de Shapiro-Wilk',
    resumen: 'Prueba de normalidad potente para muestras pequeñas.',
    definicion:
      'Compara los datos ordenados con los valores esperados bajo normalidad mediante una combinación lineal ponderada. W cercano a 1 indica normalidad; valores pequeños llevan a rechazarla.',
    unidad: 4,
    seccion: '4.2.5',
    simbolo: 'W',
    simbologia: [
      { simbolo: 'x_{(i)}', significado: 'Dato que ocupa la posición i al ordenar la muestra.' },
      { simbolo: 'a_{i}', significado: 'Coeficientes tabulados de Shapiro-Wilk, que dependen solo de n.' },
    ],
  },
  {
    id: 'prueba-no-parametrica',
    termino: 'Prueba no paramétrica',
    resumen: 'Prueba que no supone una distribución específica.',
    definicion:
      'No requiere que la población tenga una forma particular, como la normal; suele trabajar con rangos. Ejemplo: Kruskal-Wallis, alternativa al ANOVA de un factor.',
    unidad: 4,
    seccion: '4.2.6',
    simbologia: [
      { simbolo: 'H', significado: 'Estadístico de Kruskal-Wallis.' },
      { simbolo: 'R_{i}', significado: 'Suma de rangos del grupo i.' },
    ],
  },
  {
    id: 'analisis-varianza',
    termino: 'Análisis de varianza',
    resumen: 'Técnica para comparar varias medias a la vez.',
    definicion:
      'Descompone la variabilidad total en la debida a los tratamientos y la debida al error. Si la primera es grande respecto a la segunda (F grande), se concluye que las medias difieren.',
    unidad: 4,
    seccion: '4.3.1',
    simbolo: 'ANOVA',
  },
  {
    id: 'factor-tratamiento',
    termino: 'Factor y tratamiento',
    resumen: 'Variable controlada en un experimento y sus niveles.',
    definicion:
      'Un factor es una variable que el experimentador controla; cada nivel, o combinación de niveles, es un tratamiento. Ejemplo: temperatura con niveles 15, 70 y 125 °F.',
    unidad: 4,
    seccion: '4.3.1',
  },
  {
    id: 'cuadrado-medio',
    termino: 'Cuadrado medio',
    resumen: 'Suma de cuadrados dividida entre sus grados de libertad.',
    definicion: 'El cociente entre el cuadrado medio de tratamientos y el del error es el estadístico F del ANOVA.',
    unidad: 4,
    seccion: '4.3.2',
    simbolo: 'CM',
    simbologia: [
      { simbolo: 'CM = SC/gl', significado: 'Definición.' },
      { simbolo: 'MSE', significado: 'Cuadrado medio del error.' },
      { simbolo: 'SSTr', significado: 'Suma de cuadrados de tratamientos.' },
    ],
  },
  {
    id: 'diseno-bloques',
    termino: 'Diseño de bloques completos aleatorizados',
    resumen: 'Diseño que agrupa unidades similares en bloques.',
    definicion:
      'Cada tratamiento se aplica una vez en cada bloque homogéneo. Así se elimina del error la variabilidad entre bloques.',
    unidad: 4,
    seccion: '4.3.3',
  },
  {
    id: 'interaccion',
    termino: 'Interacción',
    resumen: 'El efecto de un factor depende del nivel del otro.',
    definicion:
      'En un diseño factorial hay interacción cuando la diferencia entre niveles de un factor cambia según el nivel del otro. Si es significativa, los efectos principales se interpretan con cautela.',
    unidad: 4,
    seccion: '4.3.4',
    simbolo: 'AB',
  },
  {
    id: 'comparaciones-multiples',
    termino: 'Comparaciones múltiples',
    resumen: 'Procedimientos para saber qué medias difieren.',
    definicion: 'Se aplican después de un ANOVA significativo para identificar qué parejas de medias son diferentes.',
    unidad: 4,
    seccion: '4.3.5',
    simbologia: [
      { simbolo: 'LSD', significado: 'Diferencia mínima significativa de Fisher.' },
      { simbolo: 'HSD', significado: 'Diferencia honestamente significativa de Tukey.' },
      { simbolo: 'q_{α}(k, ν)', significado: 'Valor crítico del rango estudentizado.' },
      { simbolo: 'd_{α}(k − 1, ν)', significado: 'Valor crítico de Dunnett para comparar contra un control.' },
    ],
  },
  {
    id: 'dunnett',
    termino: 'Método de Dunnett',
    resumen: 'Compara cada tratamiento contra un control.',
    definicion:
      'Cuando uno de los tratamientos es un control, solo interesan las k − 1 comparaciones contra él. Dunnett controla el error tipo I de ese conjunto y resulta más potente que comparar todas las parejas con Tukey.',
    unidad: 4,
    seccion: '4.3.5',
    simbologia: [
      { simbolo: 'ȳ_{c}', significado: 'Media del tratamiento control.' },
      { simbolo: 'd_{α}(k − 1, ν)', significado: 'Valor crítico de Dunnett con k − 1 comparaciones y ν grados de libertad del error.' },
    ],
  },
];
