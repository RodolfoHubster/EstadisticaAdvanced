/**
 * Bibliografía de la materia. Los enlaces de VitalSource requieren iniciar sesión con
 * la cuenta institucional de la UABC; los libros sin enlace se consultan en la
 * biblioteca física. Sirve como respaldo y semilla de la colección `bibliografia`.
 *
 * Enlaces verificados el 3 de noviembre de 2026.
 */

export type ClasificacionLibro = 'Recomendada' | 'Básica' | 'Complementaria';

export const CLASIFICACIONES: { valor: ClasificacionLibro; titulo: string }[] = [
  { valor: 'Recomendada', titulo: 'Recomendada por el docente' },
  { valor: 'Básica', titulo: 'Bibliografía básica' },
  { valor: 'Complementaria', titulo: 'Bibliografía complementaria' },
];

export interface Libro {
  id: string;
  titulo: string;
  autores: string;
  anio: string;
  editorial: string;
  clasificacion: ClasificacionLibro;
  enlace: string;
  descripcion: string;
}

export const BIBLIOGRAFIA_LOCAL: Libro[] = [
  // Recomendada por el docente
  {
    id: 'downey-2025',
    titulo: 'Think Stats: Exploratory Data Analysis in Python (3rd ed.)',
    autores: 'Downey, A. B.',
    anio: '2025',
    editorial: "O'Reilly Media",
    clasificacion: 'Recomendada',
    enlace: 'https://allendowney.github.io/ThinkStats/index.html',
    descripcion:
      'Estadística aplicada con Python. La versión web es gratuita y de acceso abierto; la edición impresa tiene ISBN 978-1-0981-9025-5.',
  },
  {
    id: 'bruce-2020',
    titulo: 'Practical Statistics for Data Scientists: 50+ Essential Concepts Using R and Python (2nd ed.)',
    autores: 'Bruce, P., Bruce, A. y Gedeck, P.',
    anio: '2020',
    editorial: "O'Reilly Media",
    clasificacion: 'Recomendada',
    enlace: 'https://www.amazon.com/dp/149207294X',
    descripcion: 'Conceptos de estadística para ciencia de datos con ejemplos en R y Python. ISBN 978-1-4920-7294-2.',
  },
  // Básica
  {
    id: 'walpole-2012',
    titulo: 'Probabilidad y Estadística para Ingeniería y Ciencias (9a ed.)',
    autores: 'Walpole, R. E., Myers, R. H., Myers, S. L. y Ye, K. E.',
    anio: '2012',
    editorial: 'Pearson Educación',
    clasificacion: 'Básica',
    enlace: 'https://uabc.vitalsource.com/#/books/9786073214179/',
    descripcion: 'Texto principal de inferencia, regresión y análisis de varianza.',
  },
  {
    id: 'johnson-2012',
    titulo: 'Probabilidad y estadística para ingenieros de Miller y Freund (8a ed.)',
    autores: 'Johnson, R. A.',
    anio: '2012',
    editorial: 'Pearson Educación',
    clasificacion: 'Básica',
    enlace: 'https://uabc.vitalsource.com/#/books/9786073207997/',
    descripcion: 'Libro base de las notas de clase: inferencia, regresión y diseño de experimentos.',
  },
  {
    id: 'devore-2012',
    titulo: 'Probabilidad y estadística para ingeniería y ciencias (8a ed.)',
    autores: 'Devore, J. L.',
    anio: '2012',
    editorial: 'Cengage Learning',
    clasificacion: 'Básica',
    enlace: '',
    descripcion: 'Intervalos de confianza, pruebas de hipótesis y regresión con ejemplos de ingeniería.',
  },
  {
    id: 'montgomery-runger-2010',
    titulo: 'Probabilidad y Estadística Aplicadas a la Ingeniería (2a ed.)',
    autores: 'Montgomery, D. C. y Runger, G. C.',
    anio: '2010',
    editorial: 'Limusa Wiley',
    clasificacion: 'Básica',
    enlace: '',
    descripcion: 'Regresión simple y múltiple en notación matricial.',
  },
  {
    id: 'walpole-2016',
    titulo: 'Probability and Statistics for Engineers and Scientists (9th ed.)',
    autores: 'Walpole, R. E., Myers, R. H., Myers, S. L. y Ye, K. E.',
    anio: '2016',
    editorial: 'Pearson',
    clasificacion: 'Básica',
    enlace: '',
    descripcion: 'Edición en inglés del texto principal.',
  },
  // Complementaria
  {
    id: 'montgomery-2017',
    titulo: 'Design and Analysis of Experiments (9th ed.)',
    autores: 'Montgomery, D. C.',
    anio: '2017',
    editorial: 'Wiley',
    clasificacion: 'Complementaria',
    enlace: '',
    descripcion: 'Referencia de ANOVA, diseño de bloques, diseños factoriales y comparaciones múltiples.',
  },
  {
    id: 'triola-2018',
    titulo: 'Estadística (12a ed.)',
    autores: 'Triola, M. F.',
    anio: '2018',
    editorial: 'Pearson Educación',
    clasificacion: 'Complementaria',
    enlace: 'https://uabc.vitalsource.com/#/books/9786073243773/pageid/0',
    descripcion: 'Explicaciones accesibles y ejercicios de práctica.',
  },
  {
    id: 'spiegel-2013',
    titulo: 'Probabilidad y Estadística (4a ed., Serie Schaum)',
    autores: 'Spiegel, M. R., Schiller, J. y Srinivasan, R. A.',
    anio: '2013',
    editorial: 'McGraw-Hill',
    clasificacion: 'Complementaria',
    enlace: '',
    descripcion: 'Problemas resueltos de probabilidad y estadística.',
  },
  {
    id: 'dasgupta-2010',
    titulo: 'Fundamentals of Probability: A First Course',
    autores: 'DasGupta, A.',
    anio: '2010',
    editorial: 'Springer',
    clasificacion: 'Complementaria',
    enlace: 'https://link.springer.com/book/10.1007/978-1-4419-5780-1',
    descripcion: 'Fundamentos de probabilidad. El texto completo está disponible con la suscripción institucional.',
  },
  {
    id: 'nieves-2010',
    titulo: 'Probabilidad y Estadística para Ingeniería: un enfoque moderno',
    autores: 'Nieves Hurtado, A. y Domínguez Sánchez, F. C.',
    anio: '2010',
    editorial: 'McGraw-Hill',
    clasificacion: 'Complementaria',
    enlace: '',
    descripcion: 'Enfoque aplicado con ejemplos en español.',
  },
];
