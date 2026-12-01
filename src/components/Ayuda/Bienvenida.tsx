/**
 * Ventana de bienvenida que se muestra en la primera visita y puede volver a
 * abrirse desde la ayuda.
 */
import { Icono, type NombreIcono } from '../Iconos/Icono';
import { Dialogo } from './Dialogo';
import { marcarBienvenidaVista } from './registroBienvenida';

const SECCIONES: { icono: NombreIcono; titulo: string; texto: string }[] = [
  { icono: 'libro', titulo: 'Glosario y formulario', texto: 'Términos, símbolos y fórmulas de las cuatro unidades.' },
  { icono: 'calculadora', titulo: 'Calculadoras', texto: 'Intervalos, pruebas, regresión y ANOVA con procedimiento paso a paso.' },
  { icono: 'pizarra', titulo: 'Ejemplos y material', texto: 'Ejercicios de clase resueltos y archivos compartidos por el docente.' },
  { icono: 'tabla', titulo: 'Tablas y bibliografía', texto: 'Valores críticos y los libros de consulta de la materia.' },
];

export function Bienvenida({ abierta, onCerrar }: { abierta: boolean; onCerrar: () => void }) {
  const cerrar = () => {
    marcarBienvenidaVista();
    onCerrar();
  };

  return (
    <Dialogo
      abierto={abierta}
      onCerrar={cerrar}
      etiqueta="Bienvenida"
      titulo="Sistema de Apoyo Digital para Estadística Avanzada"
      pie={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs text-tinta-secundaria">
            <Icono nombre="ayuda" className="h-4 w-4 text-uabc-verde" />
            Use el botón de ayuda de la barra para consultar cada sección.
          </p>
          <button type="button" onClick={cerrar} className="boton-primario">
            Comenzar
            <Icono nombre="flechaDerecha" className="h-4 w-4" />
          </button>
        </div>
      }
    >
      <p className="text-[15px] leading-relaxed text-tinta">
        Material de consulta y práctica para la unidad de aprendizaje Estadística Avanzada de la Facultad de Ciencias de
        la Ingeniería y Tecnología, UABC. No requiere cuenta: todas las secciones están disponibles para cualquier
        visitante.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {SECCIONES.map((seccion) => (
          <li key={seccion.titulo} className="flex gap-3 rounded-tarjeta border border-borde/50 p-3.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-marca text-uabc-dorado">
              <Icono nombre={seccion.icono} className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-sm font-semibold text-uabc-verde-noche">{seccion.titulo}</p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-tinta-secundaria">{seccion.texto}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs leading-relaxed text-tinta-secundaria">
        En la barra de navegación puede cambiar al modo oscuro y aumentar el tamaño de la letra.
      </p>
    </Dialogo>
  );
}
