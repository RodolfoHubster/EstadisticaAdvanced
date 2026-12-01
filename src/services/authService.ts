/**
 * Autenticación del docente con Firebase Authentication. El único método de acceso
 * es la cuenta institucional de Google (@uabc.edu.mx).
 *
 * Tener una cuenta institucional no basta para administrar: debe existir un documento
 * en la colección `administradores` cuyo identificador sea el correo (o el UID) del
 * docente. Las reglas de Firestore aplican la misma verificación, por lo que la
 * protección no depende solo de la interfaz.
 */
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup, signOut, type Auth, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { app, db } from './firebaseConfig';

export type { User };

/** Dominio de las cuentas institucionales autorizadas. */
export const DOMINIO_INSTITUCIONAL = 'uabc.edu.mx';

let instancia: Auth | null = null;

function obtenerAuth(): Auth {
  if (!app) throw new Error('Firebase no está configurado.');
  instancia ??= getAuth(app);
  return instancia;
}

/** Indica si el correo pertenece al dominio institucional y fue verificado por Google. */
export function esCuentaInstitucional(usuario: Pick<User, 'email' | 'emailVerified'> | null): boolean {
  const correo = usuario?.email?.toLowerCase() ?? '';
  return Boolean(usuario?.emailVerified) && correo.endsWith(`@${DOMINIO_INSTITUCIONAL}`);
}

/** Error lanzado cuando se elige una cuenta de Google ajena al dominio institucional. */
export class ErrorCuentaNoInstitucional extends Error {
  constructor(correo: string | null) {
    super(
      `La cuenta ${correo ?? 'seleccionada'} no pertenece al dominio @${DOMINIO_INSTITUCIONAL}. Ingrese con su cuenta institucional de la UABC.`,
    );
    this.name = 'ErrorCuentaNoInstitucional';
  }
}

/**
 * Observa la sesión. Una sesión que no sea institucional (por ejemplo, una cuenta
 * creada con el método anterior de correo y contraseña) se cierra automáticamente.
 */
export function observarSesion(alCambiar: (usuario: User | null) => void): () => void {
  if (!app) {
    alCambiar(null);
    return () => undefined;
  }
  const auth = obtenerAuth();
  return onAuthStateChanged(auth, (usuario) => {
    if (usuario && !esCuentaInstitucional(usuario)) {
      void signOut(auth);
      alCambiar(null);
      return;
    }
    alCambiar(usuario);
  });
}

/** Abre la ventana de Google limitada a cuentas @uabc.edu.mx. */
export async function iniciarSesionConGoogle(): Promise<void> {
  const auth = obtenerAuth();
  const proveedor = new GoogleAuthProvider();
  // `hd` sugiere a Google mostrar solo cuentas del dominio; la verificación real se hace abajo y en las reglas.
  proveedor.setCustomParameters({ hd: DOMINIO_INSTITUCIONAL, prompt: 'select_account' });
  const { user } = await signInWithPopup(auth, proveedor);
  if (!esCuentaInstitucional(user)) {
    await signOut(auth);
    throw new ErrorCuentaNoInstitucional(user.email);
  }
}

export async function cerrarSesion(): Promise<void> {
  await signOut(obtenerAuth());
}

/**
 * Verifica si el usuario está registrado en la colección `administradores`,
 * ya sea con su correo institucional (recomendado) o con su UID.
 */
export async function esAdministrador(usuario: User): Promise<boolean> {
  if (!db || !esCuentaInstitucional(usuario)) return false;
  const correo = usuario.email?.toLowerCase() ?? '';
  const consultar = async (id: string) => {
    try {
      return (await getDoc(doc(db!, 'administradores', id))).exists();
    } catch {
      return false;
    }
  };
  return (await consultar(correo)) || (await consultar(usuario.uid));
}

/** Traduce los errores de autenticación a mensajes para el usuario. */
export function mensajeErrorAutenticacion(error: unknown): string {
  if (error instanceof ErrorCuentaNoInstitucional) return error.message;
  const codigo = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  switch (codigo) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Se cerró la ventana de Google antes de completar el acceso.';
    case 'auth/popup-blocked':
      return 'El navegador bloqueó la ventana de Google. Permita las ventanas emergentes para este sitio e intente de nuevo.';
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Espere unos minutos e intente de nuevo.';
    case 'auth/network-request-failed':
      return 'No hay conexión con el servidor. Verifique su conexión a internet.';
    case 'auth/user-disabled':
      return 'La cuenta está deshabilitada.';
    case 'auth/operation-not-allowed':
      return 'El acceso con Google no está habilitado en Firebase Authentication.';
    case 'auth/unauthorized-domain':
      return 'Este dominio no está autorizado en Firebase Authentication (Configuración, Dominios autorizados).';
    default:
      return 'No fue posible completar el acceso. Intente de nuevo.';
  }
}
