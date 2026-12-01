/**
 * Inicialización del SDK modular de Firebase (v9 o superior).
 *
 * Los valores se leen de las variables de entorno `VITE_FIREBASE_*` definidas en el
 * archivo `.env.local` de la raíz del proyecto (excluido del repositorio). La plantilla
 * `.env.example` enumera las variables requeridas; los valores se obtienen en
 * Consola de Firebase > Configuración del proyecto > Tus apps > SDK de Firebase.
 *
 * Vite incorpora estos valores al código compilado: la clave web de Firebase identifica
 * al proyecto y no es una credencial privada. La protección de los datos depende de las
 * reglas de Firestore, de los dominios autorizados y de las restricciones de la clave.
 *
 * Mientras falten las variables obligatorias, la aplicación funciona con el catálogo
 * local y no intenta conectarse a Firestore.
 */
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';

const entorno = import.meta.env;

const firebaseConfig = {
  apiKey: entorno.VITE_FIREBASE_API_KEY,
  authDomain: entorno.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: entorno.VITE_FIREBASE_PROJECT_ID,
  storageBucket: entorno.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: entorno.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: entorno.VITE_FIREBASE_APP_ID,
  measurementId: entorno.VITE_FIREBASE_MEASUREMENT_ID,
};

/** Indica si el entorno contiene los valores indispensables para conectarse al proyecto. */
export const firebaseConfigurado = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.appId,
].every((valor) => typeof valor === 'string' && valor.trim() !== '');

export const app: FirebaseApp | null = firebaseConfigurado ? initializeApp(firebaseConfig) : null;

export const db: Firestore | null = app ? getFirestore(app) : null;
