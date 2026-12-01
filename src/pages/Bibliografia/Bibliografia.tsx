/** Libros de la materia con acceso a la biblioteca digital. */
import { useEffect, useState } from 'react';
import { Icono } from '../../components/Iconos/Icono';
import { EncabezadoPagina } from '../../components/Layout/EncabezadoPagina';
import { BIBLIOGRAFIA_LOCAL, CLASIFICACIONES, type Libro } from '../../data/bibliografia';

function esEnlaceInstitucional(enlace: string): boolean {
  return /uabc\.vitalsource|springer/i.test(enlace);
}

function TarjetaLibro({ libro }: { libro: Libro }) {
  return (
    <article className="flex gap-4 rounded-tarjeta bg-superficie p-5 shadow-tarjeta ring-1 ring-black/[0.035]">
      <span
        aria-hidden="true"
        className="grid h-16 w-12 shrink-0 place-items-center rounded-md bg-marca text-uabc-dorado shadow-sm ring-1 ring-black/10"
      >
        <Icono nombre="libro" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold leading-snug text-uabc-verde-noche">{libro.titulo}</h3>
        <p className="mt-1 text-sm text-tinta">
          {libro.autores}
          {libro.anio && <span className="text-tinta-secundaria"> ({libro.anio})</span>}
        </p>
        {libro.editorial && <p className="text-xs text-tinta-secundaria">{libro.editorial}</p>}
        {libro.descripcion && <p className="mt-2 text-[13px] leading-relaxed text-tinta-secundaria">{libro.descripcion}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {libro.enlace ? (
            <a href={libro.enlace} target="_blank" rel="noopener noreferrer" className="boton-secundario px-3 py-1.5 text-[13px]">
              Consultar
              <Icono nombre="enlaceExterno" className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="rounded-full bg-fondo px-2.5 py-1 text-xs text-tinta-secundaria">Disponible en biblioteca física</span>
          )}
          {libro.enlace && esEnlaceInstitucional(libro.enlace) && (
            <span className="inline-flex items-center gap-1 text-xs text-tinta-secundaria">
              <Icono nombre="candado" className="h-3.5 w-3.5" />
              Cuenta institucional UABC
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Bibliografia() {
  const [libros, setLibros] = useState<Libro[]>(BIBLIOGRAFIA_LOCAL);

  useEffect(() => {
    let vigente = true;
    import('../../services/firestoreService').then(async ({ obtenerBibliografia }) => {
      const respuesta = await obtenerBibliografia();
      if (vigente) setLibros(respuesta.elementos);
    });
    return () => {
      vigente = false;
    };
  }, []);

  return (
    <>
      <EncabezadoPagina
        etiqueta="Material de consulta"
        titulo="Bibliografía"
        descripcion={<p>Libros de la materia. Los enlaces de VitalSource piden iniciar sesión con la cuenta institucional UABC.</p>}
      />
      <div className="space-y-10">
        {CLASIFICACIONES.map(({ valor, titulo }) => {
          const lista = libros.filter((libro) => libro.clasificacion === valor);
          if (lista.length === 0) return null;
          return (
            <section key={valor}>
              <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold text-uabc-verde-noche">
                {titulo}
                <span className="rounded-full bg-superficie px-2 font-mono text-xs text-tinta-secundaria ring-1 ring-borde">{lista.length}</span>
              </h2>
              <div className="grid gap-4 lg:grid-cols-2">
                {lista.map((libro) => (
                  <TarjetaLibro key={libro.id} libro={libro} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
