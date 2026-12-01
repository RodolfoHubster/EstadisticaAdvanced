/**
 * Sistema de diseño del Sistema de Apoyo Digital para Estadística Avanzada.
 * Los tokens replican la tabla de la propuesta (sección 5, Identidad visual).
 *
 * Los colores se leen de variables CSS (src/index.css) para que el tema claro
 * y el oscuro compartan las mismas clases. Los valores se guardan como canales
 * RGB para conservar los modificadores de opacidad de Tailwind (por ejemplo,
 * `bg-uabc-verde/10`).
 *
 * @type {import('tailwindcss').Config}
 */
const variable = (nombre) => `rgb(var(--c-${nombre}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        uabc: {
          verde: variable('verde'),
          'verde-profundo': variable('verde-profundo'),
          'verde-noche': variable('verde-noche'),
          'verde-tenue': variable('verde-tenue'),
          'verde-claro': variable('verde-claro'),
          dorado: variable('dorado'),
          'dorado-hover': variable('dorado-hover'),
          'dorado-tenue': variable('dorado-tenue'),
          'dorado-texto': variable('dorado-texto'),
          'dorado-oscuro': variable('dorado-oscuro'),
          azul: variable('azul'),
        },
        /** Verde institucional sólido para superficies con texto blanco. */
        marca: variable('marca'),
        /** Texto sobre fondos dorados; no cambia con el tema. */
        'sobre-dorado': variable('sobre-dorado'),
        fondo: variable('fondo'),
        superficie: variable('superficie'),
        tinta: {
          DEFAULT: variable('tinta'),
          secundaria: variable('tinta-secundaria'),
        },
        borde: variable('borde'),
        estado: {
          error: variable('error'),
          exito: variable('exito'),
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      borderRadius: {
        tarjeta: '10px',
        contenedor: '12px',
      },
      boxShadow: {
        tarjeta: 'var(--sombra-tarjeta)',
        profunda: 'var(--sombra-profunda)',
      },
      maxWidth: {
        contenido: '1400px',
      },
      height: {
        encabezado: '80px',
      },
      borderWidth: {
        encabezado: '5px',
      },
      letterSpacing: {
        etiqueta: '0.14em',
      },
    },
  },
  plugins: [],
};
