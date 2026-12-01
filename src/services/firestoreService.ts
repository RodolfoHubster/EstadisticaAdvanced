/**
 * Acceso a datos en Firestore.
 *
 * Colecciones públicas (lectura para todos, escritura solo para docentes):
 *   glosario, simbologia, formulario, bibliografia, ejemplos, material, avisos.
 * Colección restringida:
 *   administradores (un documento por UID de docente autorizado).
 *
 * El sistema es informativo: no registra la actividad de quienes lo consultan.
 * Las lecturas públicas degradan al catálogo local cuando Firebase no está
 * configurado, la colección está vacía o la red no está disponible.
 */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  writeBatch,
  type DocumentData,
} from 'firebase/firestore';
import { BIBLIOGRAFIA_LOCAL, type ClasificacionLibro, type Libro } from '../data/bibliografia';
import type { Aviso, EjemploDocente } from '../data/contenidoDocente';
import { EJEMPLOS_CLASE } from '../data/ejemplosClase';
import { MATERIAL_LOCAL, type MaterialClase } from '../data/material';
import { FORMULARIO, type EntradaFormulario, type Expresion } from '../data/formulario';
import { GLOSARIO_LOCAL, type EntradaSimbologia, type TerminoGlosario } from '../data/glosario';
import { SIMBOLOGIA_LOCAL, type Simbolo } from '../data/simbologia';
import type { NumeroUnidad } from '../data/temario';
import { db, firebaseConfigurado } from './firebaseConfig';

export { firebaseConfigurado };

export const COLECCIONES = {
  glosario: 'glosario',
  simbologia: 'simbologia',
  formulario: 'formulario',
  bibliografia: 'bibliografia',
  ejemplos: 'ejemplos',
  material: 'material',
  avisos: 'avisos',
  administradores: 'administradores',
} as const;

export type OrigenDatos = 'firestore' | 'local';

export interface RespuestaColeccion<T> {
  elementos: T[];
  origen: OrigenDatos;
  /** Motivo por el que se recurrió al catálogo local, si aplica. */
  aviso?: string;
}

/* -------------------------------------------------------------------------- */
/* Conversión y validación de documentos                                       */
/* -------------------------------------------------------------------------- */

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor : '';
}

function unidad(valor: unknown): NumeroUnidad | null {
  return valor === 1 || valor === 2 || valor === 3 || valor === 4 ? valor : null;
}

function simbologia(valor: unknown): EntradaSimbologia[] | undefined {
  if (!Array.isArray(valor)) return undefined;
  const entradas = valor
    .filter((e): e is Record<string, unknown> => typeof e === 'object' && e !== null)
    .map((e) => ({ simbolo: texto(e.simbolo), significado: texto(e.significado) }))
    .filter((e) => e.simbolo !== '');
  return entradas.length > 0 ? entradas : undefined;
}

/** Convierte un Timestamp de Firestore en milisegundos (0 si no existe). */
export function milisegundos(valor: unknown): number {
  return valor instanceof Timestamp ? valor.toMillis() : 0;
}

function aTermino(id: string, d: DocumentData): TerminoGlosario | null {
  const u = unidad(d.unidad);
  const definicion = texto(d.definicion);
  if (!texto(d.termino) || !definicion || !u) return null;
  return {
    id,
    termino: texto(d.termino),
    resumen: texto(d.resumen) || definicion.split('. ')[0],
    definicion,
    unidad: u,
    seccion: texto(d.seccion),
    simbolo: texto(d.simbolo) || undefined,
    simbologia: simbologia(d.simbologia),
  };
}

function aSimbolo(id: string, d: DocumentData): Simbolo | null {
  const u = unidad(d.unidad);
  if (!texto(d.simbolo) || !texto(d.nombre) || !u) return null;
  return {
    id,
    simbolo: texto(d.simbolo),
    nombre: texto(d.nombre),
    lectura: texto(d.lectura) || undefined,
    significado: texto(d.significado),
    unidad: u,
  };
}

function aLibro(id: string, d: DocumentData): Libro | null {
  if (!texto(d.titulo)) return null;
  const clasificacion: ClasificacionLibro =
    d.clasificacion === 'Complementaria' || d.clasificacion === 'Recomendada' ? d.clasificacion : 'Básica';
  return {
    id,
    titulo: texto(d.titulo),
    autores: texto(d.autores),
    anio: texto(d.anio),
    editorial: texto(d.editorial),
    clasificacion,
    enlace: texto(d.enlace),
    descripcion: texto(d.descripcion),
  };
}

function aEjemplo(id: string, d: DocumentData): EjemploDocente | null {
  const u = unidad(d.unidad);
  if (!texto(d.titulo) || !u) return null;
  const valores: Record<string, string> = {};
  if (d.valores && typeof d.valores === 'object') {
    for (const [clave, valor] of Object.entries(d.valores as Record<string, unknown>)) {
      if (typeof valor === 'string' || typeof valor === 'number') valores[clave] = String(valor);
    }
  }
  return {
    id,
    titulo: texto(d.titulo),
    unidad: u,
    seccion: texto(d.seccion),
    enunciado: texto(d.enunciado),
    solucion: texto(d.solucion),
    calculadora: texto(d.calculadora),
    valores,
  };
}

function aEntradaFormulario(id: string, d: DocumentData): EntradaFormulario | null {
  const u = unidad(d.unidad);
  if (!texto(d.titulo) || !u) return null;
  const expresiones: Expresion[] = Array.isArray(d.expresiones)
    ? d.expresiones
        .filter((e: unknown): e is Record<string, unknown> => typeof e === 'object' && e !== null)
        .map((e: Record<string, unknown>) => ({ etiqueta: texto(e.etiqueta) || undefined, expresion: texto(e.expresion) }))
        .filter((e: Expresion) => e.expresion !== '')
    : [];
  return {
    id,
    unidad: u,
    seccion: texto(d.seccion),
    titulo: texto(d.titulo),
    expresiones,
    nota: texto(d.nota) || undefined,
    calculadora: texto(d.calculadora) || undefined,
  };
}

function aMaterial(id: string, d: DocumentData): MaterialClase | null {
  if (!texto(d.titulo) || !texto(d.enlace)) return null;
  return {
    id,
    titulo: texto(d.titulo),
    descripcion: texto(d.descripcion),
    enlace: texto(d.enlace),
    orden: typeof d.orden === 'number' ? d.orden : Number(d.orden) || 99,
  };
}

function aAviso(id: string, d: DocumentData): Aviso | null {
  if (!texto(d.titulo)) return null;
  const creado = milisegundos(d.creado);
  return {
    id,
    titulo: texto(d.titulo),
    contenido: texto(d.contenido),
    vigente: d.vigente !== false,
    fecha: creado ? new Date(creado) : null,
  };
}

/* -------------------------------------------------------------------------- */
/* Lecturas públicas                                                           */
/* -------------------------------------------------------------------------- */

async function leerColeccion<T>(
  nombre: string,
  convertir: (id: string, datos: DocumentData) => T | null,
  respaldo: T[],
): Promise<RespuestaColeccion<T>> {
  if (!db) return { elementos: respaldo, origen: 'local' };
  try {
    const instantanea = await getDocs(collection(db, nombre));
    const elementos = instantanea.docs
      .map((documento) => convertir(documento.id, documento.data()))
      .filter((elemento): elemento is T => elemento !== null);
    if (elementos.length === 0 && respaldo.length > 0) {
      return { elementos: respaldo, origen: 'local', aviso: `La colección "${nombre}" está vacía; se muestra el catálogo local.` };
    }
    return { elementos, origen: 'firestore' };
  } catch (error) {
    return {
      elementos: respaldo,
      origen: 'local',
      aviso: `No fue posible consultar Firestore (${error instanceof Error ? error.message : 'error desconocido'}).`,
    };
  }
}

export const obtenerGlosario = () => leerColeccion(COLECCIONES.glosario, aTermino, GLOSARIO_LOCAL);
export const obtenerSimbologia = () => leerColeccion(COLECCIONES.simbologia, aSimbolo, SIMBOLOGIA_LOCAL);
export const obtenerFormulario = () => leerColeccion(COLECCIONES.formulario, aEntradaFormulario, FORMULARIO);
export const obtenerBibliografia = () => leerColeccion(COLECCIONES.bibliografia, aLibro, BIBLIOGRAFIA_LOCAL);
export const obtenerEjemplos = () => leerColeccion(COLECCIONES.ejemplos, aEjemplo, EJEMPLOS_CLASE);
export const obtenerMaterial = () => leerColeccion(COLECCIONES.material, aMaterial, MATERIAL_LOCAL);

/** Avisos vigentes, del más reciente al más antiguo. */
export async function obtenerAvisos(): Promise<Aviso[]> {
  const { elementos } = await leerColeccion<Aviso>(COLECCIONES.avisos, aAviso, []);
  return elementos
    .filter((aviso) => aviso.vigente)
    .sort((a, b) => (b.fecha?.getTime() ?? 0) - (a.fecha?.getTime() ?? 0));
}

/* -------------------------------------------------------------------------- */
/* Administración (requiere sesión de docente; lo validan las reglas)          */
/* -------------------------------------------------------------------------- */

export interface DocumentoCrudo {
  id: string;
  datos: DocumentData;
}

function requerirBaseDatos() {
  if (!db) throw new Error('Firebase no está configurado. Revise las variables VITE_FIREBASE_* de .env.local.');
  return db;
}

export async function listarDocumentos(coleccion: string): Promise<DocumentoCrudo[]> {
  const instantanea = await getDocs(collection(requerirBaseDatos(), coleccion));
  return instantanea.docs.map((documento) => ({ id: documento.id, datos: documento.data() }));
}

/** Crea (id nulo) o actualiza un documento. Devuelve el identificador. */
export async function guardarDocumento(coleccion: string, id: string | null, datos: DocumentData): Promise<string> {
  const base = requerirBaseDatos();
  if (id) {
    await setDoc(doc(base, coleccion, id), { ...datos, actualizado: serverTimestamp() }, { merge: true });
    return id;
  }
  const referencia = await addDoc(collection(base, coleccion), {
    ...datos,
    creado: serverTimestamp(),
    actualizado: serverTimestamp(),
  });
  return referencia.id;
}

export async function eliminarDocumento(coleccion: string, id: string): Promise<void> {
  await deleteDoc(doc(requerirBaseDatos(), coleccion, id));
}

/** Datos del elemento sin el identificador y sin campos indefinidos (Firestore no los admite). */
function sinIdentificador(elemento: { id: string }): Record<string, unknown> {
  return Object.fromEntries(Object.entries(elemento).filter(([clave, valor]) => clave !== 'id' && valor !== undefined));
}

/**
 * Publica en Firestore el contenido local: glosario, simbología, formulario, bibliografía,
 * ejemplos de clase y material.
 * Sustituye los documentos que tengan el mismo identificador.
 */
export async function importarCatalogoInicial(): Promise<{
  glosario: number;
  simbologia: number;
  formulario: number;
  bibliografia: number;
  ejemplos: number;
  material: number;
}> {
  const base = requerirBaseDatos();
  const lote = writeBatch(base);
  const conjuntos: [string, { id: string }[]][] = [
    [COLECCIONES.glosario, GLOSARIO_LOCAL],
    [COLECCIONES.simbologia, SIMBOLOGIA_LOCAL],
    [COLECCIONES.formulario, FORMULARIO],
    [COLECCIONES.bibliografia, BIBLIOGRAFIA_LOCAL],
    [COLECCIONES.ejemplos, EJEMPLOS_CLASE],
    [COLECCIONES.material, MATERIAL_LOCAL],
  ];
  for (const [coleccion, elementos] of conjuntos) {
    for (const elemento of elementos) {
      lote.set(doc(base, coleccion, elemento.id), { ...sinIdentificador(elemento), actualizado: serverTimestamp() });
    }
  }
  await lote.commit();
  return {
    glosario: GLOSARIO_LOCAL.length,
    simbologia: SIMBOLOGIA_LOCAL.length,
    formulario: FORMULARIO.length,
    bibliografia: BIBLIOGRAFIA_LOCAL.length,
    ejemplos: EJEMPLOS_CLASE.length,
    material: MATERIAL_LOCAL.length,
  };
}
