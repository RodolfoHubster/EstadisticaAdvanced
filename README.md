# Sistema de Apoyo Digital para Estadística Avanzada

Aplicación web de apoyo para la materia **Estadística Avanzada** (Ingeniería en Software y Tecnologías Emergentes, UABC). Los alumnos consultan glosario, simbología, formulario, calculadoras, ejemplos resueltos, bibliografía y tablas estadísticas; el docente publica avisos, ejemplos y material desde un área administrativa a la que entra con su cuenta institucional de Google (@uabc.edu.mx).

El cálculo estadístico se ejecuta en el navegador. Firebase aloja el sitio (Hosting), guarda el contenido editable (Firestore) y controla el acceso docente (Authentication con Google).

## Tecnologías

| Área | Herramienta |
| --- | --- |
| Interfaz | React 19, TypeScript, Vite 8 |
| Estilos | Tailwind CSS 3 (PostCSS y Autoprefixer) |
| Enrutamiento | React Router DOM (HashRouter) |
| Motor matemático | TypeScript nativo; math.js para álgebra lineal |
| Datos y acceso | Firebase Firestore, Authentication y Hosting |
| Pruebas | Vitest |

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:5173`. |
| `npm test` | Validación del motor matemático, calculadoras y catálogos. |
| `npm run build` | Compilación de producción en `dist/`. |
| `npm run desplegar` | Pruebas, compilación y publicación en Firebase Hosting. |
| `npm run desplegar:reglas` | Publica solo las reglas e índices de Firestore. |
| `npm run tablas` | Regenera `src/utils/math/tablasCriticas.json` (Node.js 22.18 o superior). |

## Puesta en marcha en Firebase

1. En la consola de Firebase, cree un proyecto y registre una aplicación web.
2. Copie `.env.example` como `.env.local` y capture en él los valores del objeto de configuración de la aplicación web; escriba el identificador del proyecto en `.firebaserc`. El archivo `.env.local` no se sube al repositorio: debe existir en el equipo desde el que se compila y publica.
3. En Google Cloud Console > APIs y servicios > Credenciales, restrinja la clave de navegador creada por Firebase a los sitios `https://<proyecto>.web.app/*`, `https://<proyecto>.firebaseapp.com/*` y `http://localhost:5173/*`. La clave web de Firebase queda visible en el código publicado por diseño; las restricciones y las reglas de Firestore son las que protegen el proyecto.
4. Habilite **Firestore Database** (modo producción) y, en **Authentication > Método de acceso**, el proveedor **Google**.
5. En Authentication > Configuración > Dominios autorizados, confirme que aparezcan `<proyecto>.web.app` y `<proyecto>.firebaseapp.com`.
6. En Firestore, cree la colección `administradores` con un documento por docente cuyo identificador sea su correo institucional en minúsculas (por ejemplo, `nombre.apellido@uabc.edu.mx`).
7. En una terminal del proyecto, inicie sesión en Firebase y publique:

   ```bash
   npx firebase-tools login
   npm run desplegar
   ```

8. Entre a `https://<proyecto>.web.app/#/admin`, pulse **Continuar con Google UABC** y, en **Herramientas**, publique el catálogo base para poder editar glosario, simbología, formulario y bibliografía.

## Colecciones de Firestore

| Colección | Lectura | Escritura | Contenido |
| --- | --- | --- | --- |
| `glosario` | Pública | Docentes | Término, resumen, definición, unidad, tema, símbolo y simbología. |
| `simbologia` | Pública | Docentes | Símbolo, nombre, lectura, significado y unidad. |
| `formulario` | Pública | Docentes | Título, unidad, tema, fórmulas (etiqueta y expresión), nota y calculadora relacionada. |
| `bibliografia` | Pública | Docentes | Título, autores, año, editorial, clasificación, enlace y descripción. |
| `ejemplos` | Pública | Docentes | Enunciado, solución y datos para abrir el ejemplo en una calculadora. Incluye los ejemplos de las notas de clase. |
| `material` | Pública | Docentes | Carpetas o archivos de Google Drive (título, enlace, descripción y orden) con vista previa en el sistema. |
| `avisos` | Pública | Docentes | Avisos visibles en la página de inicio. |
| `administradores` | Propio documento | Solo consola | Un documento por docente; identificador: correo @uabc.edu.mx (o UID). |

El sistema es informativo: no requiere cuentas para consultarlo ni registra la actividad de los visitantes. Las reglas (`firestore.rules`) solo permiten escribir a cuentas de Google verificadas del dominio `uabc.edu.mx` registradas en `administradores`. Mientras Firebase no esté configurado, el sitio funciona con los catálogos locales de `src/data/`.

## Estructura

```
src/
  components/     Encabezado, ayuda, tarjetas, campos, resultados, procedimiento y gráficas
  data/           Temario, glosario, simbología, bibliografía y formulario locales
  hooks/          Historial de la sesión, filtro por unidad y preferencias de visualización
  pages/
    Admin/        Área docente: acceso con Google, editor de colecciones y herramientas
    Bibliografia/ Libros de la materia
    Calculadoras/ Catálogo, vista de calculadora y definiciones por unidad
    Dashboard/    Página de inicio
    Ejemplos/     Ejemplos del docente y de referencia
    Formulario/   Fórmulas por tema
    Glosario/     Términos y simbología
    Tablas/       Tablas estadísticas
  services/       firebaseConfig.ts, firestoreService.ts y authService.ts
  utils/math/     Motor matemático y tablasCriticas.json
```

## Funciones para el usuario

- **Procedimiento paso a paso** en las 19 calculadoras: fórmula, sustitución numérica, valores críticos, valor p y decisión.
- **Imprimir / PDF** desde el panel de resultados; la hoja impresa usa siempre la paleta clara e incluye fecha y dirección.
- **Modo oscuro** y **tamaño de letra** (tres niveles) desde la barra de navegación; la preferencia se guarda en el navegador.
- **Ayuda contextual** (botón ?) y bienvenida en la primera visita.
- Accesibilidad: navegación completa con teclado, enlace para saltar al contenido, ventanas modales nativas y respeto de la preferencia de movimiento reducido.
- Temario completo: incluye la prueba de Shapiro-Wilk (4.2.5, algoritmo de Royston) y las comparaciones de Dunnett contra un control (4.3.5), validadas contra SciPy y las tablas publicadas.

## Mantenimiento semestral

Revisión recomendada al inicio de cada semestre:

1. Verificar que los enlaces de la bibliografía y del material de Drive abran correctamente.
2. Actualizar dependencias (`npm outdated`, luego `npm update`) y confirmar que `npm test` y `npm run build` pasen.
3. Revisar en la consola de Firebase el uso del plan Spark y que las cuentas en `administradores` sigan vigentes.
4. Incorporar los ejemplos, avisos y material nuevos que indique el docente.
5. Publicar con `npm run desplegar`.

## Referencias

- Walpole, R. E., Myers, R. H., Myers, S. L. y Ye, K. E. (2012). *Probabilidad y Estadística para Ingeniería y Ciencias*. Pearson.
- Montgomery, D. C. (2017). *Design and Analysis of Experiments* (9th ed.). Wiley.
