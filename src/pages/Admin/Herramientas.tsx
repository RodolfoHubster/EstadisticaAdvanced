/** Utilidades de mantenimiento del área docente. */
import { useState } from 'react';
import { Tarjeta } from '../../components/Cards/Tarjeta';
import { Icono } from '../../components/Iconos/Icono';
import { importarCatalogoInicial } from '../../services/firestoreService';
import { mensajeErrorFirestore } from './mensajes';

export function Herramientas({ correo }: { correo: string }) {
  const [confirmar, setConfirmar] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [resultado, setResultado] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const importar = async () => {
    setOcupado(true);
    try {
      const conteo = await importarCatalogoInicial();
      setResultado({
        tipo: 'exito',
        texto: `Se publicaron ${conteo.glosario} términos, ${conteo.simbologia} símbolos, ${conteo.formulario} temas del formulario, ${conteo.bibliografia} libros, ${conteo.ejemplos} ejemplos de clase y ${conteo.material} carpetas de material.`,
      });
    } catch (error) {
      setResultado({ tipo: 'error', texto: mensajeErrorFirestore(error) });
    } finally {
      setOcupado(false);
      setConfirmar(false);
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Tarjeta etiqueta="Configuración inicial" titulo="Publicar el catálogo base" icono="subir">
        <p className="text-sm leading-relaxed text-tinta-secundaria">
          Copia a Firestore el glosario, la simbología, el formulario, la bibliografía, los ejemplos de clase y el material incluidos en el sistema, para editarlos desde este panel.
          Los registros con el mismo identificador se sobrescriben.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {confirmar ? (
            <>
              <button type="button" className="boton-primario" onClick={importar} disabled={ocupado}>
                {ocupado ? 'Publicando…' : 'Confirmar publicación'}
              </button>
              <button type="button" className="boton-secundario" onClick={() => setConfirmar(false)} disabled={ocupado}>
                Cancelar
              </button>
            </>
          ) : (
            <button type="button" className="boton-secundario" onClick={() => setConfirmar(true)}>
              <Icono nombre="subir" className="h-4 w-4" />
              Publicar catálogo base
            </button>
          )}
        </div>
        {resultado && (
          <p
            className={
              resultado.tipo === 'exito'
                ? 'mt-3 rounded-lg bg-uabc-verde-tenue px-3 py-2 text-sm text-uabc-verde'
                : 'mt-3 rounded-lg bg-estado-error/[0.06] px-3 py-2 text-sm text-estado-error'
            }
          >
            {resultado.texto}
          </p>
        )}
      </Tarjeta>

      <Tarjeta etiqueta="Accesos" titulo="Agregar otro docente" icono="usuario">
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-tinta-secundaria">
          <li>
            En la consola de Firebase, abra Firestore Database y entre a la colección{' '}
            <span className="font-mono text-tinta">administradores</span>.
          </li>
          <li>
            Agregue un documento cuyo identificador sea el correo institucional del docente, en minúsculas (por ejemplo,{' '}
            <span className="font-mono text-tinta">nombre.apellido@uabc.edu.mx</span>). Puede contener un campo{' '}
            <span className="font-mono text-tinta">nombre</span> como referencia.
          </li>
          <li>El docente ingresa con el botón de Google; no es necesario crear contraseñas.</li>
        </ol>
        <p className="mt-4 text-xs text-tinta-secundaria">
          Para retirar un acceso, elimine el documento correspondiente. Sesión actual:{' '}
          <span className="select-all font-mono text-tinta">{correo}</span>
        </p>
      </Tarjeta>
    </div>
  );
}
