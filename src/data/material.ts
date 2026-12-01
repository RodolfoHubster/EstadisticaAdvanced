/**
 * Material de clase alojado en Google Drive (carpetas o archivos compartidos con
 * "Cualquier persona con el enlace"). Sirve como respaldo y semilla de la colección
 * `material`; el docente puede agregar o cambiar enlaces desde el área administrativa.
 */

export interface MaterialClase {
  id: string;
  titulo: string;
  descripcion: string;
  enlace: string;
  /** Orden de aparición (menor primero). */
  orden: number;
}

export const MATERIAL_LOCAL: MaterialClase[] = [
  {
    id: 'drive-curso',
    titulo: 'Notas de clase y material del curso',
    descripcion: 'Presentaciones de cada tema, información general, videos de las clases y carpeta de entregas.',
    enlace: 'https://drive.google.com/drive/folders/11bCwq5pev6mWdtoONEEjJGzKM0ntCDep',
    orden: 1,
  },
  {
    id: 'drive-videos',
    titulo: 'Videos de las clases',
    descripcion: 'Grabaciones de las sesiones del curso.',
    enlace: 'https://drive.google.com/drive/folders/15mKJS3Jv82Dbbpfc_g4ZyTAxcAUr_Z22',
    orden: 2,
  },
  {
    id: 'drive-informacion',
    titulo: 'Información general',
    descripcion: 'Encuadre del curso, criterios de evaluación y documentos de referencia.',
    enlace: 'https://drive.google.com/drive/folders/1dlGb_EnZ_hz-C2LPEUN1gSjZDbUTvITI',
    orden: 3,
  },
];

export type TipoEnlace = 'carpeta' | 'archivo' | 'externo';

/**
 * Obtiene la dirección de vista previa incrustable de un enlace de Google Drive o
 * de Google Docs, Hojas o Presentaciones. Devuelve `null` si el enlace no se puede incrustar.
 */
export function vistaPrevia(enlace: string): { tipo: TipoEnlace; url: string | null } {
  const carpeta = enlace.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([\w-]+)/);
  if (carpeta) return { tipo: 'carpeta', url: `https://drive.google.com/embeddedfolderview?id=${carpeta[1]}#grid` };
  const archivo = enlace.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ?? enlace.match(/drive\.google\.com\/open\?id=([\w-]+)/);
  if (archivo) return { tipo: 'archivo', url: `https://drive.google.com/file/d/${archivo[1]}/preview` };
  const documento = enlace.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([\w-]+)/);
  if (documento) return { tipo: 'archivo', url: `https://docs.google.com/${documento[1]}/d/${documento[2]}/preview` };
  return { tipo: 'externo', url: null };
}
