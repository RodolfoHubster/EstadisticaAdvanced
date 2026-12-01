/**
 * Ejemplos tomados de las notas de clase del profesor Roberto J. Guerrero M.
 * (basadas en Johnson, Probabilidad y estadística para ingenieros de Miller y Freund).
 *
 * Cada ejemplo indica la calculadora que lo resuelve y los datos ya capturados.
 * Sirve como respaldo y semilla de la colección `ejemplos` de Firestore; una vez
 * publicado, el docente puede editarlo desde el área administrativa.
 */
import type { EjemploDocente } from './contenidoDocente';

const BASE = { modo: 'intervalo', confianza: '95', alfa: '0.05', tipo: 'bilateral' };
const PRUEBA = { ...BASE, modo: 'prueba' };

export const EJEMPLOS_CLASE: EjemploDocente[] = [
  // 1.3.1 Media, muestra grande
  {
    id: 'clase-aptitud-mecanica',
    titulo: 'Error máximo de estimación: aptitud mecánica',
    unidad: 1,
    seccion: '1.3.1',
    enunciado:
      'Un ingeniero industrial usa la media de una muestra aleatoria de n = 150 trabajadores para estimar la aptitud mecánica promedio. Por experiencia supone σ = 6.2 y obtuvo x̄ = 69.5. ¿Qué puede afirmar, con 99% de confianza, sobre el tamaño máximo de su error?',
    solucion:
      'E = z₀.₀₀₅ · σ/√n = 2.575 · 6.2/√150 = 1.30.\nCon 99% de confianza, el error de la estimación x̄ = 69.5 es cuando mucho 1.30; el intervalo es 68.20 < μ < 70.80.',
    calculadora: 'media-muestra-grande',
    valores: { ...BASE, confianza: '99', n: '150', media: '69.5', desviacion: '6.2', mu0: '' },
  },
  {
    id: 'clase-ladrillos',
    titulo: 'Conductividad térmica de ladrillos',
    unidad: 1,
    seccion: '1.3.1',
    enunciado:
      'Se quiere establecer si la conductividad térmica de cierto ladrillo difiere de 0.340. Con n = 35 determinaciones se obtuvo x̄ = 0.343; por estudios previos σ = 0.010. Use α = 0.05.',
    solucion:
      'H₀: μ = 0.340 contra H₁: μ ≠ 0.340. Se rechaza H₀ si z < −1.96 o z > 1.96.\nz = (0.343 − 0.340)/(0.010/√35) = 1.77; valor p = 0.0768.\nComo z cae entre −1.96 y 1.96, no se rechaza H₀: la diferencia puede atribuirse al azar.',
    calculadora: 'media-muestra-grande',
    valores: { ...PRUEBA, n: '35', media: '0.343', desviacion: '0.010', mu0: '0.340' },
  },
  {
    id: 'clase-piso-vinilo',
    titulo: 'Dureza superficial de piso de vinilo',
    unidad: 1,
    seccion: '1.3.1',
    enunciado:
      'La dureza del piso de vinilo tiene distribución normal con σ = 1.5. Para el segundo turno se miden n = 25 especímenes y se obtiene x̄ = 3.9. Pruebe H₀: μ = 4.5 contra H₁: μ ≠ 4.5 y calcule el valor p.',
    solucion: 'z = (3.9 − 4.5)/(1.5/√25) = −2.00; valor p = 2(0.0228) = 0.0455.\nCon α = 0.05 se rechaza H₀: la dureza media del segundo turno difiere de 4.5.',
    calculadora: 'media-muestra-grande',
    valores: { ...PRUEBA, n: '25', media: '3.9', desviacion: '1.5', mu0: '4.5' },
  },
  {
    id: 'clase-neumaticos',
    titulo: 'Vida promedio de neumáticos',
    unidad: 1,
    seccion: '1.3.1',
    enunciado:
      'Se afirma que la vida promedio de ciertos neumáticos es de al menos 28,000 millas. Con 40 neumáticos se obtuvo una vida media de 27,463 millas y s = 1,348 millas. ¿Qué se concluye si la probabilidad de error tipo I debe ser cuando mucho 0.01?',
    solucion:
      'H₀: μ ≥ 28,000 contra H₁: μ < 28,000. Se rechaza H₀ si z < −2.33.\nz = (27,463 − 28,000)/(1,348/√40) = −2.52; valor p = 0.0059.\nSe rechaza H₀ al nivel 0.01: la vida promedio es menor que la afirmada.',
    calculadora: 'media-muestra-grande',
    valores: { ...PRUEBA, alfa: '0.01', tipo: 'izquierda', n: '40', media: '27463', desviacion: '1348', mu0: '28000' },
  },
  // 1.3.2 Media, muestra pequeña
  {
    id: 'clase-punto-fusion',
    titulo: 'Punto de fusión del estaño',
    unidad: 1,
    seccion: '1.3.2',
    enunciado:
      'En seis determinaciones del punto de fusión del estaño, un químico obtiene una media de 232.26 °C con s = 0.14 °C. ¿Qué puede afirmar, con 98% de confianza, sobre el error máximo?',
    solucion: 'ν = 5 y t₀.₀₁ = 3.365. E = 3.365 · 0.14/√6 = 0.19.\nCon 98% de confianza, la temperatura determinada está a cuando mucho 0.19 °C del valor real.',
    calculadora: 'media-muestra-pequena',
    valores: { ...BASE, confianza: '98', n: '6', media: '232.26', desviacion: '0.14', mu0: '' },
  },
  {
    id: 'clase-liston',
    titulo: 'Resistencia a la rotura de un listón',
    unidad: 1,
    seccion: '1.3.2',
    enunciado:
      'Las especificaciones de un listón requieren una resistencia media de 180 libras. Cinco piezas tienen media de 169.5 libras y s = 5.7 libras. Pruebe H₀: μ = 180 contra H₁: μ < 180 con α = 0.01, suponiendo población normal.',
    solucion: 'Se rechaza H₀ si t < −3.747 (ν = 4).\nt = (169.5 − 180)/(5.7/√5) = −4.12; valor p = 0.0073.\nSe rechaza H₀: la resistencia media es menor que 180 libras.',
    calculadora: 'media-muestra-pequena',
    valores: { ...PRUEBA, alfa: '0.01', tipo: 'izquierda', n: '5', media: '169.5', desviacion: '5.7', mu0: '180' },
  },
  {
    id: 'clase-contaminacion-aire',
    titulo: 'Ejercicio 7.24: contaminación del aire',
    unidad: 1,
    seccion: '1.3.2',
    enunciado:
      'Cantidad de materia orgánica soluble en benceno (μg/m³) en ocho muestras de aire: 2.2, 1.8, 3.1, 2.0, 2.4, 2.0, 2.1, 1.2. Suponiendo población normal, construya un intervalo de confianza del 95% para la media.',
    solucion: 'x̄ = 2.1, s = 0.537 y ν = 7, con t₀.₀₂₅ = 2.365.\nE = 2.365 · 0.537/√8 = 0.45, por lo que 1.65 < μ < 2.55.',
    calculadora: 'media-muestra-pequena',
    valores: { ...BASE, n: '8', media: '2.1', desviacion: '0.5372', mu0: '' },
  },
  // 1.6.1 Diferencia de medias, muestras grandes
  {
    id: 'clase-electricidad',
    titulo: 'Consumo eléctrico en horas pico',
    unidad: 1,
    seccion: '1.6.1',
    enunciado:
      'Consumo en horas pico durante julio (kWh): 45 hogares con aire acondicionado, x̄ = 204.4 y s² = 13,825; 55 hogares sin él, ȳ = 130.0 y s² = 8,632. Obtenga un intervalo de confianza del 95% para μ₁ − μ₂.',
    solucion:
      '74.4 ± 1.96 √(13,825/45 + 8,632/55) = 74.4 ± 42.23, es decir, 32.17 < μ₁ − μ₂ < 116.63 kWh.\nComo el intervalo no contiene al 0, las medias son distintas: los hogares con aire acondicionado consumen de 32.17 a 116.63 kWh más por mes.',
    calculadora: 'diferencia-medias-conocida',
    valores: { ...BASE, n1: '45', media1: '204.4', desviacion1: '117.5798', n2: '55', media2: '130.0', desviacion2: '92.9086', d0: '0' },
  },
  {
    id: 'clase-alambre',
    titulo: 'Resistencia de alambre en aleación',
    unidad: 1,
    seccion: '1.6.1',
    enunciado:
      'Para probar que la resistencia del alambre se reduce en más de 0.050 ohm al formar aleaciones: 32 alambres estándar dan x̄ = 0.136 y s₁ = 0.004; 32 alambres en aleación dan ȳ = 0.083 y s₂ = 0.005. Use α = 0.05.',
    solucion: 'H₀: μ₁ − μ₂ = 0.050 contra H₁: μ₁ − μ₂ > 0.050. Se rechaza H₀ si z > 1.645.\nz = (0.136 − 0.083 − 0.050)/√(0.004²/32 + 0.005²/32) = 2.65; valor p = 0.004.\nSe rechaza H₀: los datos respaldan la afirmación.',
    calculadora: 'diferencia-medias-conocida',
    valores: { ...PRUEBA, tipo: 'derecha', n1: '32', media1: '0.136', desviacion1: '0.004', n2: '32', media2: '0.083', desviacion2: '0.005', d0: '0.050' },
  },
  {
    id: 'clase-bombillas',
    titulo: 'Vida de bombillas eléctricas',
    unidad: 1,
    seccion: '1.6.1',
    enunciado:
      'Una compañía afirma que sus bombillas duran más que las de su competidor. 40 bombillas propias: media de 1,647 h y s = 27 h; 40 del competidor: media de 1,638 h y s = 31 h. ¿Se respalda la afirmación con α = 0.05?',
    solucion: 'H₀: μ₁ − μ₂ = 0 contra H₁: μ₁ − μ₂ > 0. Se rechaza H₀ si z > 1.645.\nz = (1,647 − 1,638)/√(27²/40 + 31²/40) = 1.38; valor p = 0.0838.\nNo se rechaza H₀: la diferencia observada no es significativa.',
    calculadora: 'diferencia-medias-conocida',
    valores: { ...PRUEBA, tipo: 'derecha', n1: '40', media1: '1647', desviacion1: '27', n2: '40', media2: '1638', desviacion2: '31', d0: '0' },
  },
  // 1.6.2 Diferencia de medias, muestras pequeñas
  {
    id: 'clase-carbon',
    titulo: 'Capacidad calorífica del carbón de dos minas',
    unidad: 1,
    seccion: '1.6.2',
    enunciado:
      'Capacidad productora de calor (millones de calorías por tonelada). Mina 1: 8,260, 8,130, 8,350, 8,070, 8,340. Mina 2: 7,950, 7,890, 7,900, 8,140, 7,920, 7,840. Con α = 0.01, ¿la diferencia entre las medias es significativa?',
    solucion:
      'x̄ = 8,230, ȳ = 7,940, s₁² = 15,750, s₂² = 10,920 y sₚ = 114.31. Se rechaza H₀ si |t| > 3.250 (ν = 9).\nt = (8,230 − 7,940)/(114.31 √(1/5 + 1/6)) = 4.19; valor p = 0.0024.\nSe rechaza H₀: la capacidad calorífica promedio de las dos minas no es igual.',
    calculadora: 'diferencia-medias-desconocida',
    valores: { ...PRUEBA, alfa: '0.01', supuesto: 'iguales', n1: '5', media1: '8230', desviacion1: '125.4990', n2: '6', media2: '7940', desviacion2: '104.4988', d0: '0' },
  },
  {
    id: 'clase-catalizadores',
    titulo: 'Catalizadores para gasolina ecológica',
    unidad: 1,
    seccion: '1.6.2',
    enunciado:
      'Nueve corridas con cada uno de dos catalizadores dan volúmenes de producto con x̄ = 1.334, s₁² = 0.4548, ȳ = 3.766 y s₂² = 0.1089. Como s₁² es más de cuatro veces s₂², no deben combinarse las varianzas. Pruebe si las medias difieren con α = 0.05.',
    solucion:
      'Prueba de Smith-Satterthwaite: ν estimados = 11.62, que se redondean a 11 (t₀.₀₂₅ = 2.201).\nt′ = (1.334 − 3.766)/√(0.4548/9 + 0.1089/9) = −9.72.\nSe rechaza H₀: hay evidencia muy fuerte de que los volúmenes medios difieren.',
    calculadora: 'diferencia-medias-desconocida',
    valores: { ...PRUEBA, supuesto: 'distintas', n1: '9', media1: '1.334', desviacion1: '0.67439', n2: '9', media2: '3.766', desviacion2: '0.33', d0: '0' },
  },
  // 1.9 Muestras pareadas
  {
    id: 'clase-seguridad-prueba',
    titulo: 'Programa de seguridad industrial',
    unidad: 1,
    seccion: '1.9',
    enunciado:
      'Pérdidas semanales de horas-hombre por accidentes en 10 plantas, antes y después de un programa de seguridad. Antes: 45, 73, 46, 124, 33, 57, 83, 34, 26, 17. Después: 36, 60, 44, 119, 35, 51, 77, 29, 24, 11. Con α = 0.05, ¿el programa es efectivo?',
    solucion: 'Diferencias: 9, 13, 2, 5, −2, 6, 6, 5, 2, 6; d̄ = 5.2 y s_d = 4.08. Se rechaza H₀ si t > 1.833 (ν = 9).\nt = 5.2/(4.08/√10) = 4.03.\nSe rechaza H₀: el programa de seguridad es efectivo.',
    calculadora: 'muestras-pareadas',
    valores: { ...PRUEBA, tipo: 'derecha', datos1: '45 73 46 124 33 57 83 34 26 17', datos2: '36 60 44 119 35 51 77 29 24 11', d0: '0' },
  },
  {
    id: 'clase-seguridad-intervalo',
    titulo: 'Programa de seguridad: intervalo del 90%',
    unidad: 1,
    seccion: '1.9',
    enunciado: 'Con los datos del programa de seguridad industrial, encuentre un intervalo de confianza del 90% para el mejoramiento medio en horas-hombre perdidas.',
    solucion: '5.2 ± 1.833 · 4.08/√10 = 5.2 ± 2.36, por lo que 2.84 < μ_D < 7.56.\nSe tiene 90% de confianza de que, en promedio, se pierden entre 2.8 y 7.6 horas-hombre menos por semana.',
    calculadora: 'muestras-pareadas',
    valores: { ...BASE, confianza: '90', datos1: '45 73 46 124 33 57 83 34 26 17', datos2: '36 60 44 119 35 51 77 29 24 11', d0: '0' },
  },
  {
    id: 'clase-aguas-residuales',
    titulo: 'Sólidos suspendidos en aguas residuales',
    unidad: 1,
    seccion: '1.9',
    enunciado:
      'Once muestras de afluente se dividieron entre un laboratorio comercial y el laboratorio estatal. Comercial: 27, 23, 64, 44, 30, 75, 26, 124, 54, 30, 14. Estatal: 15, 13, 22, 29, 31, 64, 30, 64, 56, 20, 21. Obtenga un intervalo de confianza del 95% para la diferencia media.',
    solucion: 'd̄ = 13.27 y s_d² = 418.6, con t₀.₀₂₅ = 2.228 (ν = 10).\n13.27 ± 2.228 √(418.61/11), es decir, −0.47 < μ_D < 27.02.\nComo el intervalo contiene al 0, no se puede afirmar que los laboratorios difieran.',
    calculadora: 'muestras-pareadas',
    valores: { ...BASE, datos1: '27 23 64 44 30 75 26 124 54 30 14', datos2: '15 13 22 29 31 64 30 64 56 20 21', d0: '0' },
  },
  // 1.5 Varianza
  {
    id: 'clase-indice-refraccion',
    titulo: 'Índice de refracción del vidrio',
    unidad: 1,
    seccion: '1.5',
    enunciado:
      'Los índices de refracción de 20 piezas de vidrio tienen una varianza de 1.20 × 10⁻⁴. Construya un intervalo de confianza del 95% para la desviación estándar σ.',
    solucion: 'Con ν = 19, χ²₀.₉₇₅ = 8.907 y χ²₀.₀₂₅ = 32.852.\n0.000069 < σ² < 0.000256 y, al tomar la raíz cuadrada, 0.0083 < σ < 0.0160.',
    calculadora: 'varianza',
    valores: { ...BASE, n: '20', varianza: '0.00012', varianza0: '' },
  },
  {
    id: 'clase-intervalo-sigma',
    titulo: 'Intervalo del 98% para σ con datos',
    unidad: 1,
    seccion: '1.5',
    enunciado: 'Datos: 66.3, 63.5, 64.9, 61.8, 64.3, 64.7, 65.1, 64.5, 68.4, 63.2. Construya un intervalo de confianza del 98% para σ.',
    solucion: 'x̄ = 64.67, s² = 3.1934 y s = 1.787. Con ν = 9, χ²₀.₀₁ = 21.666 y χ²₀.₉₉ = 2.088.\n1.152 < σ < 3.710.',
    calculadora: 'varianza',
    valores: { ...BASE, confianza: '98', n: '10', varianza: '3.193444', varianza0: '' },
  },
  {
    id: 'clase-obleas',
    titulo: 'Bruñido de obleas de silicio',
    unidad: 1,
    seccion: '1.5',
    enunciado:
      'El bruñido es aceptable solo si σ es cuando mucho 0.50 mil. El grosor de 15 cubos cortados tiene s = 0.64 mil. Pruebe H₀: σ = 0.50 contra H₁: σ > 0.50 con α = 0.05.',
    solucion: 'Se rechaza H₀ si χ² > 23.685 (ν = 14).\nχ² = 14(0.64)²/(0.50)² = 22.94.\nNo se rechaza H₀: no hay evidencia suficiente para concluir que el proceso sea insatisfactorio.',
    calculadora: 'varianza',
    valores: { ...PRUEBA, tipo: 'derecha', n: '15', varianza: '0.4096', varianza0: '0.25' },
  },
  // 1.8 Dos varianzas
  {
    id: 'clase-chapado',
    titulo: 'Variabilidad del chapado de plata',
    unidad: 1,
    seccion: '1.8',
    enunciado:
      'Se quiere saber si el chapado de la compañía 1 es menos variable que el de la compañía 2. Con muestras de 12 trabajos: s₁ = 0.035 mil y s₂ = 0.062 mil. Pruebe H₀: σ₁² = σ₂² contra H₁: σ₁² < σ₂² con α = 0.05.\nEn la calculadora, la muestra 1 es la compañía 2 para que F = s₂²/s₁².',
    solucion: 'Se rechaza H₀ si F > 2.82 (ν = 11 y 11).\nF = 0.062²/0.035² = 3.14.\nSe rechaza H₀: el chapado de la compañía 1 es menos variable.',
    calculadora: 'cociente-varianzas',
    valores: { ...PRUEBA, tipo: 'derecha', n1: '12', varianza1: '0.003844', n2: '12', varianza2: '0.001225' },
  },
  {
    id: 'clase-carbon-varianzas',
    titulo: 'Igualdad de varianzas: carbón de dos minas',
    unidad: 1,
    seccion: '1.8',
    enunciado: 'Con los datos de las dos minas de carbón (s₁² = 15,750 con n₁ = 5; s₂² = 10,920 con n₂ = 6), pruebe con α = 0.02 si es razonable suponer varianzas iguales.',
    solucion: 'Se rechaza H₀ si F > 11.4 (ν = 4 y 5).\nF = 15,750/10,920 = 1.44.\nNo se rechaza H₀: no hay razón para dudar de la igualdad de varianzas.',
    calculadora: 'cociente-varianzas',
    valores: { ...PRUEBA, alfa: '0.02', n1: '5', varianza1: '15750', n2: '6', varianza2: '10920' },
  },
  {
    id: 'clase-catalizadores-varianzas',
    titulo: 'Intervalo del 98% para σ₂²/σ₁²: catalizadores',
    unidad: 1,
    seccion: '1.8',
    enunciado:
      'Con los datos de los catalizadores (n₁ = n₂ = 9, s₁² = 0.4548 y s₂² = 0.1089), obtenga un intervalo de confianza del 98% para σ₂²/σ₁².\nEn la calculadora, la muestra 1 es el catalizador 2.',
    solucion: 'Con ν = (8, 8), F₀.₀₁ = 6.03.\n(1/6.03)(0.1089/0.4548) < σ₂²/σ₁² < 6.03(0.1089/0.4548), es decir, 0.04 < σ₂²/σ₁² < 1.44.',
    calculadora: 'cociente-varianzas',
    valores: { ...BASE, confianza: '98', n1: '9', varianza1: '0.1089', n2: '9', varianza2: '0.4548' },
  },
  // Unidad II
  {
    id: 'clase-evaporacion',
    titulo: 'Velocidad del aire y coeficiente de evaporación',
    unidad: 2,
    seccion: '2.1',
    enunciado:
      'Velocidad del aire x (cm/s): 20, 60, 100, 140, 180, 220, 260, 300, 340, 380. Coeficiente de evaporación y (mm²/s): 0.18, 0.37, 0.35, 0.78, 0.56, 0.75, 1.18, 1.36, 1.17, 1.65. Ajuste la recta de mínimos cuadrados, estime y para x = 190 y pruebe H₀: β = 0 con α = 0.05.',
    solucion:
      'Sxx = 132,000, Sxy = 505.40 y Syy = 2.13745. b = 0.00383 y a = 0.069, por lo que ŷ = 0.069 + 0.00383x.\nPara x = 190, ŷ = 0.80 mm²/s. sₑ² = 0.0253 y el IC del 95% para α es −0.164 < α < 0.302.\nt = 8.75 > 2.306: se rechaza H₀; hay relación entre la velocidad del aire y el coeficiente de evaporación.',
    calculadora: 'regresion-simple',
    valores: {
      x: '20 60 100 140 180 220 260 300 340 380',
      y: '0.18 0.37 0.35 0.78 0.56 0.75 1.18 1.36 1.17 1.65',
      confianza: '95',
      x0: '190',
    },
  },
  // Unidad III
  {
    id: 'clase-barras-aleacion',
    titulo: 'Giros para romper barras de aleación',
    unidad: 3,
    seccion: '3.1',
    enunciado:
      'Número de giros y para romper una barra de aleación forjada, según el porcentaje de dos elementos de aleación (x₁ y x₂). Ajuste un plano de regresión de mínimos cuadrados y estime y cuando x₁ = 2.5 y x₂ = 12.',
    solucion: 'Al resolver las ecuaciones normales: b₀ = 46.4, b₁ = 7.78 y b₂ = −1.65.\nŷ = 46.4 + 7.78x₁ − 1.65x₂; para x₁ = 2.5 y x₂ = 12, ŷ = 46.0 giros.',
    calculadora: 'regresion-multiple',
    valores: {
      datos:
        'giros elementoA elementoB\n41 1 5\n49 2 5\n69 3 5\n65 4 5\n40 1 10\n50 2 10\n58 3 10\n57 4 10\n31 1 15\n36 2 15\n44 3 15\n57 4 15\n19 1 20\n31 2 20\n33 3 20\n43 4 20',
      confianza: '95',
      x0: '2.5 12',
    },
  },
  {
    id: 'clase-barniz',
    titulo: 'Tiempo de secado de un barniz (regresión polinomial)',
    unidad: 3,
    seccion: '3.3',
    enunciado:
      'Tiempo de secado y (horas) de un barniz según los gramos de aditivo x: x = 0, 1, …, 8 e y = 12, 10.5, 10, 8, 7, 8, 7.5, 8.5, 9. Ajuste un polinomio de segundo grado y prediga el tiempo de secado con 6.5 g de aditivo.\nEl polinomio se ajusta como regresión múltiple con las columnas x y x².',
    solucion: 'ŷ = 12.2 − 1.85x + 0.183x²; para x = 6.5 (x² = 42.25), el tiempo de secado estimado es de unas 7.9 horas.',
    calculadora: 'regresion-multiple',
    valores: {
      datos: 'tiempo aditivo aditivo2\n12 0 0\n10.5 1 1\n10 2 4\n8 3 9\n7 4 16\n8 5 25\n7.5 6 36\n8.5 7 49\n9 8 64',
      confianza: '95',
      x0: '6.5 42.25',
    },
  },
];
