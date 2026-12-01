/**
 * Material de clase: carpetas y archivos de Google Drive con vista previa dentro del sistema.
 */
import { useEffect, useState } from 'react';
import { Icono } from '../../components/Iconos/Icono';
import { EncabezadoPagina } from '../../components/Layout/EncabezadoPagina';
import { MATERIAL_LOCAL, vistaPrevia, type MaterialClase } from '../../data/material';
import { cx } from '../../utils/clases';

export default function Material() {
  const [materiales, setMateriales] = useState<MaterialClase[]>(MATERIAL_LOCAL);
  const [seleccion, setSeleccion] = useState<string>(MATERIAL_LOCAL[0]?.id ?? '');

  useEffect(() => {
    let vigente = true;
    import('../../services/firestoreService').then(async ({ obtenerMaterial }) => {
      const respuesta = await obtenerMaterial();
      if (!vigente) return;
      const ordenados = [...respuesta.elementos].sort((a, b) => a.orden - b.orden);
      setMateriales(ordenados);
      setSeleccion((actual) => (ordenados.some((m) => m.id === actual) ? actual : (ordenados[0]?.id ?? '')));
    });
    return () => {
      vigente = false;
    };
  }, []);

  const actual = materiales.find((m) => m.id === seleccion) ?? materiales[0];
  const previa = actual ? vistaPrevia(actual.enlace) : null;

  return (
    <>
      <EncabezadoPagina
        etiqueta="Material de apoyo"
        titulo="Material de clase"
        descripcion={<p>Notas, presentaciones y videos del curso. Se consultan aquí mismo o se abren en Google Drive.</p>}
      />

      {materiales.length === 0 ? (
        <p className="rounded-tarjeta border border-dashed border-borde bg-superficie/60 px-5 py-6 text-sm text-tinta-secundaria">
          Aún no hay material publicado.
        </p>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <nav aria-label="Material disponible" className="space-y-2 lg:col-span-4 xl:col-span-3">
            {materiales.map((material) => (
              <button
                key={material.id}
                type="button"
                onClick={() => setSeleccion(material.id)}
                aria-current={material.id === actual?.id ? 'true' : undefined}
                className={cx(
                  'flex w-full items-start gap-3 rounded-tarjeta px-4 py-3 text-left shadow-tarjeta ring-1 transition-colors',
                  material.id === actual?.id ? 'bg-marca text-white ring-marca' : 'bg-superficie ring-black/[0.035] hover:ring-uabc-verde/40',
                )}
              >
                <Icono
                  nombre={vistaPrevia(material.enlace).tipo === 'carpeta' ? 'capas' : 'libro'}
                  className={cx('mt-0.5 h-5 w-5 shrink-0', material.id === actual?.id ? 'text-uabc-dorado' : 'text-uabc-verde')}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{material.titulo}</span>
                  {material.descripcion && (
                    <span className={cx('mt-0.5 block text-xs', material.id === actual?.id ? 'text-uabc-verde-claro' : 'text-tinta-secundaria')}>
                      {material.descripcion}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </nav>

          {actual && (
            <section className="overflow-hidden rounded-tarjeta bg-superficie shadow-tarjeta ring-1 ring-black/[0.035] lg:col-span-8 xl:col-span-9">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-fondo px-5 py-3">
                <h2 className="text-[15px] font-semibold text-uabc-verde-noche">{actual.titulo}</h2>
                <a href={actual.enlace} target="_blank" rel="noopener noreferrer" className="boton-secundario px-3 py-1.5 text-[13px]">
                  Abrir en Google Drive
                  <Icono nombre="enlaceExterno" className="h-3.5 w-3.5" />
                </a>
              </header>
              {previa?.url ? (
                <iframe
                  key={previa.url}
                  src={previa.url}
                  title={`Vista previa: ${actual.titulo}`}
                  className="h-[70vh] min-h-[420px] w-full border-0 bg-fondo"
                  allow="autoplay; fullscreen"
                  loading="lazy"
                />
              ) : (
                <p className="px-5 py-10 text-center text-sm text-tinta-secundaria">
                  Este enlace no admite vista previa. Use el botón «Abrir en Google Drive».
                </p>
              )}
              {previa?.tipo === 'carpeta' && (
                <p className="border-t border-fondo px-5 py-2.5 text-xs text-tinta-secundaria">
                  Al hacer clic en un archivo o subcarpeta se abre en una pestaña nueva de Google Drive.
                </p>
              )}
            </section>
          )}
        </div>
      )}
    </>
  );
}
