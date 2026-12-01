/**
 * Inicialización del SDK modular de Firebase (v9 o superior).
 *
 * Sustituya cada valor del objeto `firebaseConfig` por las credenciales del proyecto
 * (Consola de Firebase > Configuración del proyecto > Tus apps > SDK de Firebase).
 * Mientras los valores conserven el prefijo "TU_", la aplicación funciona con el
 * catálogo local y no intenta conectarse a Firestore.
 */
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBv8CpaZpIcmnqGN6Epx9V2LEpHGPeEHQU',
  authDomain: 'estadisticaavanzada-8e172.firebaseapp.com',
  projectId: 'estadisticaavanzada-8e172',
  storageBucket: 'estadisticaavanzada-8e172.firebasestorage.app',
  messagingSenderId: '806593617022',
  appId: '1:806593617022:web:de1a7ec0a3f35cacdbcc2f',
  measurementId: 'G-KJY3J8YNFE',
};

/** Indica si el objeto de configuración ya contiene credenciales reales. */
export const firebaseConfigurado = Object.values(firebaseConfig).every(
  (valor) => valor.trim() !== '' && !valor.startsWith('TU_'),
);

export const app: FirebaseApp | null = firebaseConfigurado ? initializeApp(firebaseConfig) : null;

export const db: Firestore | null = app ? getFirestore(app) : null;
