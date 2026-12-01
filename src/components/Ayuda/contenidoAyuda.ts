/**
 * Textos de ayuda del botón "?". Cada sección del sistema tiene una explicación
 * breve; además se incluyen los controles generales y la lectura de resultados.
 */
import type { NombreIcono } from '../Iconos/Icono';

export interface AyudaSeccion {
  titulo: string;
  icono: NombreIcono;
  descripcion: string;
  puntos: string[];
}

const SECCIONES: { ruta: string; ayuda: AyudaSeccion }[] = [
  {
    ruta: '/calculadoras/',
    ayuda: {
      titulo: 'Calculadora',
      icono: 'calculadora',
      descripcion: 'Resuelve la técnica seleccionada con los datos que usted capture.',
      puntos: [
        'Capture los datos en la tarjeta izquierda. Las listas aceptan valores separados por comas, espacios o saltos de línea.',
        'Pulse «Calcular». Si un dato no es válido, el campo se marca en rojo con la explicación.',
        '«Ejemplo» carga un ejercicio de referencia de los libros de texto; «Limpiar» borra la captura.',
        'El panel derecho muestra el resultado principal, la decisión de la prueba, las gráficas, el procedimiento paso a paso y la interpretación.',
        '«Imprimir / PDF» genera una hoja con los datos y el resultado para entregarla o guardarla.',
      ],
    },
  },
  {
    ruta: '/calculadoras',
    ayuda: {
      titulo: 'Calculadoras',
      icono: 'calculadora',
      descripcion: 'Catálogo de las técnicas del temario, agrupadas por unidad.',
      puntos: [
        'Filtre por unidad con los botones superiores.',
        'Cada tarjeta indica la sección del temario (§) y si calcula intervalos, pruebas de hipótesis o ambos.',
      ],
    },
  },
  {
    ruta: '/glosario',
    ayuda: {
      titulo: 'Glosario',
      icono: 'libro',
      descripcion: 'Definiciones de los términos del curso y significado de cada símbolo.',
      puntos: [
        'Escriba en el buscador o filtre por unidad.',
        'Pulse una tarjeta para desplegar la definición completa y su simbología.',
        'La pestaña «Simbología» explica cómo se lee y qué representa cada símbolo.',
      ],
    },
  },
  {
    ruta: '/formulario',
    ayuda: {
      titulo: 'Formulario',
      icono: 'formula',
      descripcion: 'Fórmulas del curso organizadas por unidad y tema.',
      puntos: ['Cada entrada incluye una nota de uso y, cuando existe, un acceso a la calculadora correspondiente.'],
    },
  },
  {
    ruta: '/ejemplos',
    ayuda: {
      titulo: 'Ejemplos',
      icono: 'pizarra',
      descripcion: 'Ejercicios resueltos de las notas de clase y de los libros de texto.',
      puntos: [
        '«Ver solución» muestra la resolución escrita.',
        '«Resolver en la calculadora» abre la calculadora con los datos del ejemplo ya capturados.',
      ],
    },
  },
  {
    ruta: '/material',
    ayuda: {
      titulo: 'Material',
      icono: 'capas',
      descripcion: 'Carpetas y archivos de Google Drive compartidos por el docente.',
      puntos: [
        'Seleccione un elemento de la lista para verlo dentro del sistema.',
        'Si la vista previa no carga, use «Abrir en Drive».',
      ],
    },
  },
  {
    ruta: '/bibliografia',
    ayuda: {
      titulo: 'Bibliografía',
      icono: 'biblioteca',
      descripcion: 'Libros de la materia: recomendados por el docente, básicos y complementarios.',
      puntos: ['El enlace de cada libro abre su ficha o su versión en línea en una pestaña nueva.'],
    },
  },
  {
    ruta: '/tablas',
    ayuda: {
      titulo: 'Tablas estadísticas',
      icono: 'tabla',
      descripcion: 'Valores críticos de las distribuciones z, t, χ², F y del rango estudentizado (Tukey).',
      puntos: [
        'Elija la tabla en las pestañas superiores.',
        'Pulse una celda para resaltar su fila y su columna.',
        'La consulta calcula el valor exacto para grados de libertad o niveles que no aparecen en la tabla.',
      ],
    },
  },
  {
    ruta: '/admin',
    ayuda: {
      titulo: 'Acceso docente',
      icono: 'candado',
      descripcion: 'Área exclusiva para docentes autorizados.',
      puntos: [
        'El ingreso es únicamente con la cuenta institucional de Google (@uabc.edu.mx).',
        'Desde aquí se publican avisos, ejemplos, material, glosario, simbología, formulario y bibliografía.',
      ],
    },
  },
];

const INICIO: AyudaSeccion = {
  titulo: 'Inicio',
  icono: 'inicio',
  descripcion: 'Resumen del curso y accesos rápidos.',
  puntos: [
    'Los avisos del docente aparecen en la parte superior.',
    'Las tarjetas de unidad llevan a sus calculadoras; el historial guarda los cálculos de esta visita.',
  ],
};

/** Ayuda de la sección que corresponde a la ruta actual. */
export function ayudaDeRuta(ruta: string): AyudaSeccion {
  return SECCIONES.find((s) => ruta.startsWith(s.ruta))?.ayuda ?? INICIO;
}

/** Controles disponibles en todas las páginas. */
export const CONTROLES: { icono: NombreIcono; nombre: string; descripcion: string }[] = [
  { icono: 'luna', nombre: 'Tema', descripcion: 'Alterna entre el modo claro y el modo oscuro.' },
  { icono: 'letra', nombre: 'Tamaño de letra', descripcion: 'Aumenta el texto en dos niveles; un tercer clic lo regresa al tamaño normal.' },
  { icono: 'ayuda', nombre: 'Ayuda', descripcion: 'Abre esta ventana con la explicación de la sección actual.' },
  { icono: 'imprimir', nombre: 'Imprimir / PDF', descripcion: 'En las calculadoras, genera una hoja imprimible. Elija «Guardar como PDF» como impresora para obtener el archivo.' },
];

/** Conceptos que aparecen en los resultados de las calculadoras. */
export const LECTURA_RESULTADOS: { termino: string; descripcion: string }[] = [
  { termino: 'H₀ y H₁', descripcion: 'Hipótesis nula y alternativa. La prueba decide si los datos dan evidencia suficiente para rechazar H₀.' },
  { termino: 'α', descripcion: 'Nivel de significancia: probabilidad aceptada de rechazar H₀ cuando es verdadera (por ejemplo, 0.05).' },
  { termino: 'Valor p', descripcion: 'Probabilidad de obtener un estadístico tan extremo como el observado si H₀ fuera cierta. Si p ≤ α, se rechaza H₀.' },
  { termino: 'Valor crítico', descripcion: 'Frontera de la región de rechazo. En la gráfica, la zona dorada es la región de rechazo y la línea azul, el estadístico.' },
  { termino: 'Intervalo de confianza', descripcion: 'Rango de valores plausibles del parámetro con el nivel de confianza indicado (1 − α).' },
  { termino: 'Origen del valor crítico', descripcion: '«Tabla» indica que coincide con las tablas impresas; «motor» indica que se calculó con precisión para un caso que no aparece en ellas.' },
];
