/**
 * Preferencias de visualización del usuario: tema (claro u oscuro) y tamaño de letra.
 * Se guardan en el navegador del visitante; index.html las aplica antes de pintar la
 * página para evitar el destello del tema claro al cargar.
 */
import { useCallback, useState } from 'react';

export type Tema = 'claro' | 'oscuro';
export type TamanoLetra = 'normal' | 'grande' | 'muy-grande';

const CLAVE_TEMA = 'ea-tema';
const CLAVE_LETRA = 'ea-letra';
const TAMANOS: TamanoLetra[] = ['normal', 'grande', 'muy-grande'];

export const ETIQUETA_TAMANO: Record<TamanoLetra, string> = {
  normal: 'normal',
  grande: 'grande',
  'muy-grande': 'muy grande',
};

function guardar(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Almacenamiento no disponible (modo privado o bloqueado): la preferencia dura solo esta visita.
  }
}

function temaActual(): Tema {
  return document.documentElement.classList.contains('dark') ? 'oscuro' : 'claro';
}

function tamanoActual(): TamanoLetra {
  const valor = document.documentElement.dataset.letra;
  return valor === 'grande' || valor === 'muy-grande' ? valor : 'normal';
}

export function usePreferencias() {
  const [tema, setTema] = useState<Tema>(temaActual);
  const [tamano, setTamano] = useState<TamanoLetra>(tamanoActual);

  const alternarTema = useCallback(() => {
    const siguiente: Tema = temaActual() === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.classList.toggle('dark', siguiente === 'oscuro');
    guardar(CLAVE_TEMA, siguiente);
    setTema(siguiente);
  }, []);

  const cambiarTamano = useCallback(() => {
    const siguiente = TAMANOS[(TAMANOS.indexOf(tamanoActual()) + 1) % TAMANOS.length];
    if (siguiente === 'normal') delete document.documentElement.dataset.letra;
    else document.documentElement.dataset.letra = siguiente;
    guardar(CLAVE_LETRA, siguiente);
    setTamano(siguiente);
  }, []);

  return { tema, tamano, alternarTema, cambiarTamano };
}
