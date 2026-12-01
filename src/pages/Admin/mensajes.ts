/** Traduce los errores de Firestore a mensajes comprensibles para el docente. */
export function mensajeErrorFirestore(error: unknown): string {
  const codigo = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  switch (codigo) {
    case 'permission-denied':
      return 'Su cuenta no tiene permiso para esta operación. Verifique que su UID esté registrado en la colección "administradores" y que las reglas de Firestore estén publicadas.';
    case 'unavailable':
      return 'No hay conexión con Firestore. Verifique su conexión a internet.';
    case 'failed-precondition':
      return 'Firestore requiere un índice para esta consulta. Publique firestore.indexes.json.';
    default:
      return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
  }
}
