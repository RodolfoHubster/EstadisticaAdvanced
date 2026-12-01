/**
 * Contenido que publica el docente desde el área administrativa.
 */
import type { NumeroUnidad } from './temario';

export interface EjemploDocente {
  id: string;
  titulo: string;
  unidad: NumeroUnidad;
  seccion: string;
  enunciado: string;
  solucion: string;
  /** Identificador de la calculadora con la que se resuelve (opcional). */
  calculadora: string;
  /** Valores precargados en la calculadora, por identificador de campo. */
  valores: Record<string, string>;
}

export interface Aviso {
  id: string;
  titulo: string;
  contenido: string;
  vigente: boolean;
  fecha: Date | null;
}
