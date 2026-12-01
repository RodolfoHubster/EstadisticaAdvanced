/** Registro, en el navegador del visitante, de si la bienvenida ya se mostró. */
const CLAVE_BIENVENIDA = 'ea-bienvenida';

export function bienvenidaVista(): boolean {
  try {
    return localStorage.getItem(CLAVE_BIENVENIDA) === '1';
  } catch {
    return true;
  }
}

export function marcarBienvenidaVista() {
  try {
    localStorage.setItem(CLAVE_BIENVENIDA, '1');
  } catch {
    // Sin almacenamiento disponible: la bienvenida podría mostrarse de nuevo en otra visita.
  }
}
