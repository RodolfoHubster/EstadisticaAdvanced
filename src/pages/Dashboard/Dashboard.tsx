/**
 * Página de inicio: avisos del docente, selector de unidades, accesos rápidos
 * e historial de la sesión.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Tarjeta } from '../../components/Cards/Tarjeta';
import { TarjetaHistorial } from '../../components/Cards/TarjetaHistorial';
import { TarjetaUnidad } from '../../components/Cards/TarjetaUnidad';
import { Icono, type NombreIcono } from '../../components/Iconos/Icono';
import { EncabezadoPagina } from '../../components/Layout/EncabezadoPagina';
import type { Aviso } from '../../data/contenidoDocente';
import { FORMULARIO } from '../../data/formulario';
import { GLOSARIO_LOCAL } from '../../data/glosario';
import { HORAS_TOTALES, UNIDADES } from '../../data/temario';
import { useHistorialSesion } from '../../hooks/useHistorialSesion';
import { CALCULADORAS, calculadorasDeUnidad } from '../Calculadoras/definiciones';

const ACCESOS_RAPIDOS = ['media-muestra-grande', 'media-muestra-pequena', 'regresion-simple', 'regresion-multiple', 'tabla-contingencia', 'anova-un-factor'];

const MATERIAL: { ruta: string; titulo: string; detalle: string; icono: NombreIcono }[] = [
  { ruta: '/ejemplos', titulo: 'Ejemplos resueltos', detalle: 'Ejemplos de clase listos para abrir en la calculadora.', icono: 'pizarra' },
  { ruta: '/bibliografia', titulo: 'Bibliografía', detalle: 'Libros de la materia en la biblioteca digital.', icono: 'biblioteca' },
  { ruta: '/glosario?vista=simbologia', titulo: 'Simbología', detalle: 'Qué significa cada símbolo y cómo se lee.', icono: 'formula' },
];

const formatoFecha = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long' });

function Indicador({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  return (
    <div className="bg-superficie px-5 py-4">
      <p className="font-mono text-[1.9rem] font-semibold leading-none tracking-tight text-uabc-verde cifra">{valor}</p>
      <p className="mt-2 text-sm text-tinta-secundaria">{etiqueta}</p>
    </div>
  );
}

export default function Dashboard() {
  const historial = useHistorialSesion();
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const accesos = ACCESOS_RAPIDOS.map((id) => CALCULADORAS.find((c) => c.id === id)).filter((c) => c !== undefined);

  // Los avisos se consultan después del primer render para no demorar la página.
  useEffect(() => {
    let vigente = true;
    import('../../services/firestoreService')
      .then(async (servicio) => {
        if (!vigente) return;
        const lista = await servicio.obtenerAvisos();
        if (vigente) setAvisos(lista);
      })
      .catch(() => undefined);
    return () => {
      vigente = false;
    };
  }, []);

  return (
    <>
      <EncabezadoPagina
        etiqueta="Material de apoyo"
        titulo="Estadística Avanzada"
        descripcion={<p>Glosario, fórmulas, calculadoras, ejemplos y bibliografía de la materia en un solo lugar.</p>}
        acciones={
          <>
            <Link to="/calculadoras" className="boton-primario">
              <Icono nombre="calculadora" className="h-4 w-4" />
              Calculadoras
            </Link>
            <Link to="/glosario" className="boton-secundario">
              <Icono nombre="libro" className="h-4 w-4" />
              Glosario
            </Link>
          </>
        }
      />

      {avisos.length > 0 && (
        <section aria-label="Avisos del docente" className="mb-8 space-y-3">
          {avisos.map((aviso) => (
            <article
              key={aviso.id}
              className="flex gap-4 rounded-tarjeta border-l-[5px] border-uabc-dorado bg-superficie px-5 py-4 shadow-tarjeta"
            >
              <Icono nombre="megafono" className="mt-0.5 h-5 w-5 shrink-0 text-uabc-dorado-hover" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h2 className="text-[15px] font-semibold text-uabc-verde-noche">{aviso.titulo}</h2>
                  {aviso.fecha && <span className="text-xs text-tinta-secundaria">{formatoFecha.format(aviso.fecha)}</span>}
                </div>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-tinta">{aviso.contenido}</p>
              </div>
            </article>
          ))}
        </section>
      )}

      <section
        aria-label="Contenido del sistema"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-tarjeta bg-fondo shadow-tarjeta ring-1 ring-black/[0.035] lg:grid-cols-4"
      >
        <Indicador valor={String(UNIDADES.length)} etiqueta="Unidades" />
        <Indicador valor={`${HORAS_TOTALES} h`} etiqueta="Horas de contenido" />
        <Indicador valor={String(CALCULADORAS.length)} etiqueta="Calculadoras" />
        <Indicador valor={String(GLOSARIO_LOCAL.length)} etiqueta="Términos del glosario" />
      </section>

      <section className="mt-10" aria-labelledby="titulo-unidades">
        <h2 id="titulo-unidades" className="mb-4 text-xl font-semibold text-uabc-verde-noche">
          Unidades
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {UNIDADES.map((unidad) => (
            <TarjetaUnidad
              key={unidad.numero}
              unidad={unidad}
              conteos={{
                glosario: GLOSARIO_LOCAL.filter((t) => t.unidad === unidad.numero).length,
                formulas: FORMULARIO.filter((f) => f.unidad === unidad.numero).length,
                calculadoras: calculadorasDeUnidad(unidad.numero).length,
              }}
            />
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3" aria-label="Material de la materia">
        {MATERIAL.map((material) => (
          <Link
            key={material.ruta}
            to={material.ruta}
            className="group flex items-start gap-4 rounded-tarjeta bg-superficie p-5 shadow-tarjeta ring-1 ring-black/[0.035] transition-all hover:-translate-y-0.5 hover:ring-uabc-verde/30"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-marca text-uabc-dorado">
              <Icono nombre={material.icono} className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold text-uabc-verde-noche group-hover:text-uabc-verde">{material.titulo}</span>
              <span className="mt-0.5 block text-sm text-tinta-secundaria">{material.detalle}</span>
            </span>
          </Link>
        ))}
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Tarjeta etiqueta="Acceso rápido" titulo="Calculadoras más usadas" icono="calculadora" className="lg:col-span-2" cuerpoClassName="p-0">
          <ul className="grid divide-y divide-fondo sm:grid-cols-2 sm:divide-y-0">
            {accesos.map((calculadora) => (
              <li key={calculadora.id} className="sm:border-b sm:border-fondo sm:odd:border-r">
                <Link
                  to={`/calculadoras/${calculadora.id}`}
                  className="group flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-uabc-verde-tenue/60 sm:px-6"
                >
                  <span className="w-16 shrink-0 font-mono text-[11px] text-tinta-secundaria">§{calculadora.seccion}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-tinta group-hover:text-uabc-verde">
                    {calculadora.titulo}
                  </span>
                  <Icono
                    nombre="flechaDerecha"
                    className="h-4 w-4 shrink-0 text-tinta-secundaria transition-transform group-hover:translate-x-0.5 group-hover:text-uabc-verde"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Tarjeta>
        <TarjetaHistorial entradas={historial} maximo={5} />
      </div>

    </>
  );
}
