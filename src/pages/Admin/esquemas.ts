/**
 * Esquemas de las colecciones que administra el docente. Cada esquema declara los
 * campos del formulario y cómo se convierten entre el formulario y el documento.
 */
import type { DocumentData } from 'firebase/firestore';
import type { NombreIcono } from '../../components/Iconos/Icono';
import { milisegundos, type DocumentoCrudo } from '../../services/firestoreService';
import { CALCULADORAS } from '../Calculadoras/definiciones';

export type TipoCampoAdmin = 'texto' | 'textoLargo' | 'unidad' | 'seleccion' | 'lista' | 'booleano' | 'url' | 'pares' | 'calculadora';

export interface CampoAdmin {
  id: string;
  etiqueta: string;
  tipo: TipoCampoAdmin;
  requerido?: boolean;
  ayuda?: string;
  placeholder?: string;
  opciones?: { valor: string; etiqueta: string }[];
  filas?: number;
  ancho?: 'medio';
  predeterminado?: string;
  /** Para el tipo 'pares': nombres de las dos propiedades de cada elemento y cuál contiene notación matemática. */
  pares?: { claves: [string, string]; formula: 0 | 1; ejemplo: string };
}

export interface EsquemaColeccion {
  clave: string;
  coleccion: string;
  titulo: string;
  singular: string;
  icono: NombreIcono;
  campos: CampoAdmin[];
  titular: (datos: DocumentData) => string;
  detallar: (datos: DocumentData) => string;
  ordenar: (a: DocumentoCrudo, b: DocumentoCrudo) => number;
}

/** Valores del formulario: todo se edita como texto. */
export type ValoresAdmin = Record<string, string>;

const ROMANOS = ['', 'I', 'II', 'III', 'IV'];
const texto = (valor: unknown) => (typeof valor === 'string' ? valor : '');
const porTexto = (campo: string) => (a: DocumentoCrudo, b: DocumentoCrudo) =>
  texto(a.datos[campo]).localeCompare(texto(b.datos[campo]), 'es');
const porUnidadYSeccion = (a: DocumentoCrudo, b: DocumentoCrudo) =>
  Number(a.datos.unidad) - Number(b.datos.unidad) ||
  texto(a.datos.seccion).localeCompare(texto(b.datos.seccion), 'es', { numeric: true });

const campoUnidad: CampoAdmin = { id: 'unidad', etiqueta: 'Unidad', tipo: 'unidad', requerido: true };

export const ESQUEMAS: EsquemaColeccion[] = [
  {
    clave: 'avisos',
    coleccion: 'avisos',
    titulo: 'Avisos',
    singular: 'aviso',
    icono: 'megafono',
    campos: [
      { id: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true, placeholder: 'Examen de la Unidad II' },
      { id: 'contenido', etiqueta: 'Contenido', tipo: 'textoLargo', requerido: true, filas: 4 },
      { id: 'vigente', etiqueta: 'Mostrar en la página de inicio', tipo: 'booleano', predeterminado: 'si' },
    ],
    titular: (d) => texto(d.titulo),
    detallar: (d) => (d.vigente === false ? 'Oculto' : 'Visible en el inicio'),
    ordenar: (a, b) => milisegundos(b.datos.creado) - milisegundos(a.datos.creado),
  },
  {
    clave: 'ejemplos',
    coleccion: 'ejemplos',
    titulo: 'Ejemplos',
    singular: 'ejemplo',
    icono: 'pizarra',
    campos: [
      { id: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true, placeholder: 'Intervalo para el tiempo promedio de respuesta' },
      { ...campoUnidad, ancho: 'medio' },
      { id: 'seccion', etiqueta: 'Tema', tipo: 'texto', placeholder: '1.3.2', ancho: 'medio' },
      { id: 'enunciado', etiqueta: 'Enunciado', tipo: 'textoLargo', requerido: true, filas: 5 },
      { id: 'solucion', etiqueta: 'Solución (se muestra al pulsar "Ver solución")', tipo: 'textoLargo', filas: 5 },
      {
        id: 'calculadora',
        etiqueta: 'Calculadora asociada (opcional)',
        tipo: 'calculadora',
        ayuda: 'Los alumnos podrán abrir el ejemplo en la calculadora con estos datos ya capturados.',
      },
    ],
    titular: (d) => texto(d.titulo),
    detallar: (d) => `Unidad ${ROMANOS[Number(d.unidad)] ?? ''}${d.seccion ? ` · §${texto(d.seccion)}` : ''}`,
    ordenar: porUnidadYSeccion,
  },
  {
    clave: 'glosario',
    coleccion: 'glosario',
    titulo: 'Glosario',
    singular: 'término',
    icono: 'libro',
    campos: [
      { id: 'termino', etiqueta: 'Término', tipo: 'texto', requerido: true },
      { id: 'resumen', etiqueta: 'Definición breve (una línea)', tipo: 'texto', requerido: true },
      { id: 'definicion', etiqueta: 'Definición completa', tipo: 'textoLargo', requerido: true, filas: 4 },
      { ...campoUnidad, ancho: 'medio' },
      { id: 'seccion', etiqueta: 'Tema', tipo: 'texto', requerido: true, placeholder: '1.1.3', ancho: 'medio' },
      { id: 'simbolo', etiqueta: 'Símbolo principal', tipo: 'texto', placeholder: 'H_{0}', ayuda: 'Use _{ } para subíndices y ^{ } para superíndices.' },
      {
        id: 'simbologia',
        etiqueta: 'Simbología',
        tipo: 'pares',
        pares: { claves: ['simbolo', 'significado'], formula: 0, ejemplo: 'μ_{0} | Valor hipotético de la media' },
      },
    ],
    titular: (d) => texto(d.termino),
    detallar: (d) => `Unidad ${ROMANOS[Number(d.unidad)] ?? ''} · §${texto(d.seccion)}`,
    ordenar: porTexto('termino'),
  },
  {
    clave: 'simbologia',
    coleccion: 'simbologia',
    titulo: 'Simbología',
    singular: 'símbolo',
    icono: 'formula',
    campos: [
      { id: 'simbolo', etiqueta: 'Símbolo', tipo: 'texto', requerido: true, placeholder: 'χ^{2}', ancho: 'medio', ayuda: 'Use _{ } y ^{ }.' },
      { id: 'lectura', etiqueta: 'Cómo se lee', tipo: 'texto', placeholder: 'ji cuadrada', ancho: 'medio' },
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'texto', requerido: true },
      { id: 'significado', etiqueta: 'Significado', tipo: 'textoLargo', requerido: true, filas: 3 },
      campoUnidad,
    ],
    titular: (d) => `${texto(d.simbolo)} · ${texto(d.nombre)}`,
    detallar: (d) => `Unidad ${ROMANOS[Number(d.unidad)] ?? ''}`,
    ordenar: (a, b) => Number(a.datos.unidad) - Number(b.datos.unidad) || porTexto('nombre')(a, b),
  },
  {
    clave: 'formulario',
    coleccion: 'formulario',
    titulo: 'Formulario',
    singular: 'tema del formulario',
    icono: 'formula',
    campos: [
      { id: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true, placeholder: 'Media, muestra pequeña' },
      { ...campoUnidad, ancho: 'medio' },
      { id: 'seccion', etiqueta: 'Tema', tipo: 'texto', requerido: true, placeholder: '1.3.2', ancho: 'medio' },
      {
        id: 'expresiones',
        etiqueta: 'Fórmulas',
        tipo: 'pares',
        requerido: true,
        pares: { claves: ['etiqueta', 'expresion'], formula: 1, ejemplo: 'Intervalo | x̄ ± t_{α/2, n−1} · s/√n' },
      },
      { id: 'nota', etiqueta: 'Nota (opcional)', tipo: 'textoLargo', filas: 2 },
      {
        id: 'calculadora',
        etiqueta: 'Calculadora relacionada',
        tipo: 'lista',
        opciones: [{ valor: '', etiqueta: 'Ninguna' }, ...CALCULADORAS.map((c) => ({ valor: c.id, etiqueta: `§${c.seccion} ${c.titulo}` }))],
      },
    ],
    titular: (d) => texto(d.titulo),
    detallar: (d) => `Unidad ${ROMANOS[Number(d.unidad)] ?? ''} · §${texto(d.seccion)}`,
    ordenar: porUnidadYSeccion,
  },
  {
    clave: 'material',
    coleccion: 'material',
    titulo: 'Material',
    singular: 'material',
    icono: 'capas',
    campos: [
      { id: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true, placeholder: 'Presentaciones de la Unidad II' },
      {
        id: 'enlace',
        etiqueta: 'Enlace de Google Drive',
        tipo: 'url',
        requerido: true,
        placeholder: 'https://drive.google.com/drive/folders/…',
        ayuda: 'Carpeta o archivo compartido como «Cualquier persona con el enlace: Lector». Se mostrará con vista previa.',
      },
      { id: 'descripcion', etiqueta: 'Descripción breve', tipo: 'textoLargo', filas: 2 },
      { id: 'orden', etiqueta: 'Orden de aparición', tipo: 'texto', placeholder: '1', ancho: 'medio', ayuda: 'Número; el menor aparece primero.' },
    ],
    titular: (d) => texto(d.titulo),
    detallar: (d) => texto(d.enlace),
    ordenar: (a, b) => Number(a.datos.orden ?? 99) - Number(b.datos.orden ?? 99),
  },
  {
    clave: 'bibliografia',
    coleccion: 'bibliografia',
    titulo: 'Bibliografía',
    singular: 'libro',
    icono: 'biblioteca',
    campos: [
      { id: 'titulo', etiqueta: 'Título', tipo: 'texto', requerido: true },
      { id: 'autores', etiqueta: 'Autores', tipo: 'texto', requerido: true },
      { id: 'anio', etiqueta: 'Año', tipo: 'texto', ancho: 'medio' },
      { id: 'editorial', etiqueta: 'Editorial', tipo: 'texto', ancho: 'medio' },
      {
        id: 'clasificacion',
        etiqueta: 'Clasificación',
        tipo: 'seleccion',
        predeterminado: 'Básica',
        opciones: [
          { valor: 'Recomendada', etiqueta: 'Recomendada' },
          { valor: 'Básica', etiqueta: 'Básica' },
          { valor: 'Complementaria', etiqueta: 'Complementaria' },
        ],
      },
      {
        id: 'enlace',
        etiqueta: 'Enlace',
        tipo: 'url',
        placeholder: 'https://…',
        ayuda: 'Biblioteca digital UABC, sitio de la editorial o un archivo compartido en Drive con acceso de lectura.',
      },
      { id: 'descripcion', etiqueta: 'Descripción breve', tipo: 'textoLargo', filas: 2 },
    ],
    titular: (d) => texto(d.titulo),
    detallar: (d) => `${texto(d.autores)}${d.anio ? ` (${texto(d.anio)})` : ''}`,
    ordenar: (a, b) => texto(a.datos.clasificacion).localeCompare(texto(b.datos.clasificacion)) || porTexto('titulo')(a, b),
  },
];

/* -------------------------------------------------------------------------- */
/* Conversión formulario <-> documento                                         */
/* -------------------------------------------------------------------------- */

/** Clave auxiliar del formulario donde se guardan, en JSON, los valores de la calculadora. */
export const CLAVE_VALORES = 'valores';

export function aFormulario(esquema: EsquemaColeccion, datos: DocumentData | null): ValoresAdmin {
  const valores: ValoresAdmin = {};
  for (const campo of esquema.campos) {
    const valor = datos?.[campo.id];
    switch (campo.tipo) {
      case 'unidad':
        valores[campo.id] = valor ? String(valor) : '';
        break;
      case 'booleano':
        valores[campo.id] = datos ? (valor === false ? 'no' : 'si') : (campo.predeterminado ?? 'no');
        break;
      case 'pares': {
        const [a, b] = campo.pares?.claves ?? ['a', 'b'];
        valores[campo.id] = Array.isArray(valor)
          ? valor.map((e: Record<string, unknown>) => (texto(e[a]) ? `${texto(e[a])} | ${texto(e[b])}` : texto(e[b]))).join('\n')
          : '';
        break;
      }
      case 'calculadora':
        valores[campo.id] = texto(valor);
        valores[CLAVE_VALORES] = JSON.stringify(datos?.valores ?? {});
        break;
      default:
        valores[campo.id] = datos ? (typeof valor === 'number' ? String(valor) : texto(valor)) : (campo.predeterminado ?? '');
    }
  }
  return valores;
}

export type ResultadoConversion = { datos: DocumentData; errores?: undefined } | { datos?: undefined; errores: Record<string, string> };

/**
 * Convierte líneas "primera parte | segunda parte" en objetos. Una línea sin "|" se
 * toma como segunda parte (por ejemplo, una fórmula sin etiqueta).
 */
export function leerPares(texto: string, [a, b]: [string, string]): Record<string, string>[] {
  return texto
    .split(/\r?\n/)
    .map((linea) => linea.trim())
    .filter((linea) => linea !== '')
    .map((linea) => {
      const separador = linea.indexOf('|');
      return separador < 0
        ? { [a]: '', [b]: linea }
        : { [a]: linea.slice(0, separador).trim(), [b]: linea.slice(separador + 1).trim() };
    });
}

export function aDocumento(esquema: EsquemaColeccion, valores: ValoresAdmin): ResultadoConversion {
  const datos: DocumentData = {};
  const errores: Record<string, string> = {};
  for (const campo of esquema.campos) {
    const crudo = (valores[campo.id] ?? '').trim();
    if (campo.requerido && crudo === '') {
      errores[campo.id] = `${campo.etiqueta} es obligatorio.`;
      continue;
    }
    switch (campo.tipo) {
      case 'unidad': {
        const numero = Number(crudo);
        if (![1, 2, 3, 4].includes(numero)) errores[campo.id] = 'Seleccione una unidad.';
        datos[campo.id] = numero;
        break;
      }
      case 'booleano':
        datos[campo.id] = crudo === 'si';
        break;
      case 'url':
        if (crudo && !/^https?:\/\//i.test(crudo)) errores[campo.id] = 'El enlace debe iniciar con http:// o https://.';
        datos[campo.id] = crudo;
        break;
      case 'pares':
        datos[campo.id] = leerPares(crudo, campo.pares?.claves ?? ['a', 'b']);
        break;
      case 'calculadora': {
        datos[campo.id] = crudo;
        let valoresCalculadora: Record<string, string> = {};
        try {
          valoresCalculadora = crudo ? (JSON.parse(valores[CLAVE_VALORES] || '{}') as Record<string, string>) : {};
        } catch {
          errores[campo.id] = 'Los datos de la calculadora no son válidos.';
        }
        datos[CLAVE_VALORES] = valoresCalculadora;
        break;
      }
      default:
        datos[campo.id] = crudo;
    }
  }
  return Object.keys(errores).length > 0 ? { errores } : { datos };
}
