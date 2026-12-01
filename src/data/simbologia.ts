/**
 * Catálogo local de simbología: qué representa cada símbolo, cómo se lee y dónde se usa.
 * Sirve como respaldo y semilla de la colección `simbologia` de Firestore.
 */
import type { NumeroUnidad } from './temario';

export interface Simbolo {
  id: string;
  /** Notación con la sintaxis de subíndices _{ } y superíndices ^{ }. */
  simbolo: string;
  nombre: string;
  /** Forma de leer el símbolo en voz alta. */
  lectura?: string;
  significado: string;
  unidad: NumeroUnidad;
}

export const SIMBOLOGIA_LOCAL: Simbolo[] = [
  // Unidad I
  { id: 'mu', simbolo: 'μ', nombre: 'Media poblacional', lectura: 'mu', significado: 'Promedio de toda la población. Es un parámetro, generalmente desconocido.', unidad: 1 },
  { id: 'mu0', simbolo: 'μ_{0}', nombre: 'Media hipotética', lectura: 'mu sub cero', significado: 'Valor de μ que se supone en la hipótesis nula.', unidad: 1 },
  { id: 'sigma', simbolo: 'σ', nombre: 'Desviación estándar poblacional', lectura: 'sigma', significado: 'Dispersión de los datos de la población alrededor de μ.', unidad: 1 },
  { id: 'sigma2', simbolo: 'σ^{2}', nombre: 'Varianza poblacional', lectura: 'sigma cuadrada', significado: 'Cuadrado de la desviación estándar poblacional.', unidad: 1 },
  { id: 'x-barra', simbolo: 'x̄', nombre: 'Media muestral', lectura: 'x barra', significado: 'Promedio de los datos de la muestra; estima a μ.', unidad: 1 },
  { id: 's', simbolo: 's', nombre: 'Desviación estándar muestral', significado: 'Dispersión de la muestra; estima a σ. Se calcula con divisor n − 1.', unidad: 1 },
  { id: 's2', simbolo: 's^{2}', nombre: 'Varianza muestral', lectura: 's cuadrada', significado: 'Σ(xᵢ − x̄)²/(n − 1); estima a σ².', unidad: 1 },
  { id: 'n', simbolo: 'n', nombre: 'Tamaño de muestra', significado: 'Número de observaciones de la muestra.', unidad: 1 },
  { id: 'p', simbolo: 'p', nombre: 'Proporción poblacional', significado: 'Fracción de la población con la característica de interés.', unidad: 1 },
  { id: 'p-gorro', simbolo: 'p̂', nombre: 'Proporción muestral', lectura: 'p gorro', significado: 'x/n, fracción de éxitos en la muestra; estima a p. Su complemento es q̂ = 1 − p̂.', unidad: 1 },
  { id: 'alfa', simbolo: 'α', nombre: 'Nivel de significancia', lectura: 'alfa', significado: 'Probabilidad de rechazar H₀ siendo verdadera. En intervalos, área total de las colas.', unidad: 1 },
  { id: 'confianza', simbolo: '1 − α', nombre: 'Nivel de confianza', lectura: 'uno menos alfa', significado: 'Probabilidad asociada al intervalo de confianza, por ejemplo 0.95.', unidad: 1 },
  { id: 'beta-error', simbolo: 'β', nombre: 'Probabilidad de error tipo II', lectura: 'beta', significado: 'Probabilidad de no rechazar H₀ siendo falsa. 1 − β es la potencia de la prueba.', unidad: 1 },
  { id: 'h0', simbolo: 'H_{0}', nombre: 'Hipótesis nula', lectura: 'hache cero', significado: 'Afirmación que se somete a prueba.', unidad: 1 },
  { id: 'h1', simbolo: 'H_{1}', nombre: 'Hipótesis alternativa', lectura: 'hache uno', significado: 'Afirmación que se acepta si se rechaza H₀.', unidad: 1 },
  { id: 'valor-p', simbolo: 'p', nombre: 'Valor p', significado: 'Probabilidad, suponiendo H₀ cierta, de un resultado al menos tan extremo como el observado.', unidad: 1 },
  { id: 'z-critico', simbolo: 'z_{α/2}', nombre: 'Valor crítico normal', lectura: 'z sub alfa medios', significado: 'Valor de la normal estándar con área α/2 a su derecha; 1.96 para 95% de confianza.', unidad: 1 },
  { id: 't-critico', simbolo: 't_{α/2, ν}', nombre: 'Valor crítico t', significado: 'Valor de la distribución t con ν grados de libertad y área α/2 a su derecha.', unidad: 1 },
  { id: 'nu', simbolo: 'ν', nombre: 'Grados de libertad', lectura: 'nu', significado: 'Número de valores que pueden variar libremente; define la forma de t, χ² y F.', unidad: 1 },
  { id: 'chi2', simbolo: 'χ^{2}', nombre: 'Ji-cuadrada', lectura: 'ji cuadrada', significado: 'Estadístico y distribución para varianzas, bondad de ajuste e independencia.', unidad: 1 },
  { id: 'f', simbolo: 'F', nombre: 'Estadístico F', significado: 'Cociente de varianzas; se compara con la distribución F(ν₁, ν₂).', unidad: 1 },
  { id: 'margen', simbolo: 'E', nombre: 'Margen de error', significado: 'Semiamplitud del intervalo: valor crítico por error estándar.', unidad: 1 },
  { id: 'ee', simbolo: 'EE', nombre: 'Error estándar', significado: 'Desviación estándar de un estimador; para x̄ es σ/√n.', unidad: 1 },
  { id: 'sp2', simbolo: 's^{2}_{p}', nombre: 'Varianza combinada', lectura: 's sub p cuadrada', significado: 'Estimación común de la varianza de dos poblaciones con varianzas iguales.', unidad: 1 },
  { id: 'd0', simbolo: 'd_{0}', nombre: 'Diferencia hipotética', significado: 'Valor de μ₁ − μ₂ (o de μ_D) bajo H₀; normalmente 0.', unidad: 1 },
  { id: 'd-barra', simbolo: 'd̄', nombre: 'Media de las diferencias', lectura: 'd barra', significado: 'Promedio de las diferencias en muestras pareadas.', unidad: 1 },
  { id: 'sd', simbolo: 's_{d}', nombre: 'Desviación de las diferencias', significado: 'Desviación estándar de las diferencias en muestras pareadas.', unidad: 1 },
  // Unidad II
  { id: 'b0', simbolo: 'b_{0}', nombre: 'Intercepto estimado', lectura: 'b sub cero', significado: 'Valor estimado de y cuando x = 0; estima a β₀.', unidad: 2 },
  { id: 'b1', simbolo: 'b_{1}', nombre: 'Pendiente estimada', lectura: 'b sub uno', significado: 'Cambio promedio de y por cada unidad que aumenta x; estima a β₁.', unidad: 2 },
  { id: 'y-gorro', simbolo: 'ŷ', nombre: 'Valor estimado', lectura: 'y gorro', significado: 'Valor de y que predice el modelo.', unidad: 2 },
  { id: 'y-barra', simbolo: 'ȳ', nombre: 'Media de y', lectura: 'y barra', significado: 'Promedio de los valores observados de la respuesta.', unidad: 2 },
  { id: 'residual', simbolo: 'e_{i}', nombre: 'Residual', significado: 'Diferencia yᵢ − ŷᵢ entre el valor observado y el estimado.', unidad: 2 },
  { id: 'sxx', simbolo: 'S_{xx}', nombre: 'Suma de cuadrados de x', significado: 'Σ(xᵢ − x̄)²; mide la dispersión de x.', unidad: 2 },
  { id: 'sxy', simbolo: 'S_{xy}', nombre: 'Suma de productos cruzados', significado: 'Σ(xᵢ − x̄)(yᵢ − ȳ); mide cómo varían x e y juntas.', unidad: 2 },
  { id: 'sst', simbolo: 'SST', nombre: 'Suma de cuadrados total', significado: 'Variabilidad total de la respuesta alrededor de su media.', unidad: 2 },
  { id: 'ssr', simbolo: 'SSR', nombre: 'Suma de cuadrados de la regresión', significado: 'Parte de la variabilidad explicada por el modelo.', unidad: 2 },
  { id: 'sse', simbolo: 'SSE', nombre: 'Suma de cuadrados del error', significado: 'Parte de la variabilidad que el modelo no explica.', unidad: 2 },
  { id: 'r', simbolo: 'r', nombre: 'Coeficiente de correlación', significado: 'Fuerza y dirección de la relación lineal, entre −1 y 1.', unidad: 2 },
  { id: 'rho', simbolo: 'ρ', nombre: 'Correlación poblacional', lectura: 'rho', significado: 'Parámetro que estima r.', unidad: 2 },
  { id: 'r2', simbolo: 'R^{2}', nombre: 'Coeficiente de determinación', lectura: 'R cuadrada', significado: 'Proporción de la variabilidad de y explicada por el modelo.', unidad: 2 },
  { id: 'x0', simbolo: 'x_{0}', nombre: 'Punto de predicción', significado: 'Valor de x en el que se estima o predice la respuesta.', unidad: 2 },
  // Unidad III
  { id: 'matriz-x', simbolo: 'X', nombre: 'Matriz de diseño', significado: 'Columna de unos seguida de los valores de las variables independientes.', unidad: 3 },
  { id: 'transpuesta', simbolo: 'X^{T}', nombre: 'Transpuesta de X', lectura: 'X transpuesta', significado: 'Matriz X con filas y columnas intercambiadas.', unidad: 3 },
  { id: 'inversa', simbolo: '(X^{T}X)^{−1}', nombre: 'Inversa de XᵀX', significado: 'Matriz que, multiplicada por XᵀX, da la identidad. Se usa para obtener β̂.', unidad: 3 },
  { id: 'beta-gorro', simbolo: 'β̂', nombre: 'Coeficientes estimados', lectura: 'beta gorro', significado: 'Vector de coeficientes de mínimos cuadrados: (XᵀX)⁻¹Xᵀy.', unidad: 3 },
  { id: 'k', simbolo: 'k', nombre: 'Número de variables', significado: 'Cantidad de variables independientes del modelo.', unidad: 3 },
  { id: 'r2-aj', simbolo: 'R^{2}_{aj}', nombre: 'R² ajustado', significado: 'R² corregido por el número de variables del modelo.', unidad: 3 },
  { id: 'cjj', simbolo: 'c_{jj}', nombre: 'Elemento diagonal', significado: 'Elemento j de la diagonal de (XᵀX)⁻¹; s²·c_jj es la varianza de β̂_j.', unidad: 3 },
  // Unidad IV
  { id: 'o-i', simbolo: 'o_{i}', nombre: 'Frecuencia observada', significado: 'Número de observaciones registradas en la categoría i.', unidad: 4 },
  { id: 'e-i', simbolo: 'e_{i}', nombre: 'Frecuencia esperada', significado: 'Número de observaciones esperado en la categoría i si H₀ es cierta.', unidad: 4 },
  { id: 'd-ks', simbolo: 'D', nombre: 'Estadístico de Kolmogorov-Smirnov', significado: 'Mayor distancia entre la distribución empírica y la teórica.', unidad: 4 },
  { id: 'a2', simbolo: 'A^{2}', nombre: 'Estadístico de Anderson-Darling', significado: 'Medida de desajuste que pondera más las colas.', unidad: 4 },
  { id: 'w', simbolo: 'W', nombre: 'Estadístico de Shapiro-Wilk', significado: 'Valores cercanos a 1 indican normalidad.', unidad: 4 },
  { id: 'h-kw', simbolo: 'H', nombre: 'Estadístico de Kruskal-Wallis', significado: 'Compara los rangos promedio de k grupos.', unidad: 4 },
  { id: 'sstr', simbolo: 'SSTr', nombre: 'Suma de cuadrados de tratamientos', significado: 'Variabilidad entre las medias de los tratamientos.', unidad: 4 },
  { id: 'mse', simbolo: 'MSE', nombre: 'Cuadrado medio del error', significado: 'SSE dividida entre sus grados de libertad; estima la varianza del error.', unidad: 4 },
  { id: 'tau', simbolo: 'τ_{i}', nombre: 'Efecto del tratamiento', lectura: 'tau sub i', significado: 'Desviación de la media del tratamiento i respecto a la media general.', unidad: 4 },
  { id: 'q', simbolo: 'q_{α}(k, ν)', nombre: 'Rango estudentizado', significado: 'Valor crítico del método de Tukey para k medias y ν grados de libertad del error.', unidad: 4 },
  { id: 'lsd', simbolo: 'LSD', nombre: 'Diferencia mínima significativa', significado: 'Umbral de Fisher para declarar distintas dos medias.', unidad: 4 },
  { id: 'hsd', simbolo: 'HSD', nombre: 'Diferencia honestamente significativa', significado: 'Umbral de Tukey para declarar distintas dos medias.', unidad: 4 },
  { id: 'dunnett', simbolo: 'd_{α}(k − 1, ν)', nombre: 'Valor crítico de Dunnett', significado: 'Umbral para comparar cada tratamiento contra un control.', unidad: 4 },
];
