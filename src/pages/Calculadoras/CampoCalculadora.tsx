/**
 * Representa un campo declarado en una DefinicionCalculadora. Se usa en la vista de
 * la calculadora y en el editor de ejemplos del área docente.
 */
import { CampoDatos } from '../../components/Inputs/CampoDatos';
import { CampoNumerico } from '../../components/Inputs/CampoNumerico';
import { CampoOpciones } from '../../components/Inputs/CampoOpciones';
import { describirDatos } from './definiciones/lectura';
import type { Campo, ValoresFormulario } from './definiciones/tipos';

interface CampoCalculadoraProps {
  campo: Exclude<Campo, { tipo: 'separador' }>;
  valores: ValoresFormulario;
  error?: string;
  onCambio: (id: string, valor: string) => void;
  /** Prefijo para los identificadores HTML cuando hay varios formularios en la página. */
  prefijoId?: string;
}

export function CampoCalculadora({ campo, valores, error, onCambio, prefijoId = '' }: CampoCalculadoraProps) {
  const valor = valores[campo.id] ?? '';
  const cambiar = (nuevo: string) => onCambio(campo.id, nuevo);
  const id = `${prefijoId}${campo.id}`;
  switch (campo.tipo) {
    case 'numero':
      return (
        <CampoNumerico
          id={id}
          etiqueta={campo.etiqueta}
          simbolo={campo.simbolo}
          valor={valor}
          onCambio={cambiar}
          ayuda={campo.ayuda}
          error={error}
          sufijo={campo.sufijo}
          placeholder={campo.placeholder}
          sugerencias={campo.sugerencias}
        />
      );
    case 'opciones':
      return (
        <CampoOpciones
          id={id}
          etiqueta={campo.etiqueta}
          valor={valor}
          opciones={campo.opciones}
          onCambio={cambiar}
          ayuda={campo.ayuda}
          destacado={campo.destacado}
        />
      );
    case 'datos':
      return (
        <CampoDatos
          id={id}
          etiqueta={campo.etiqueta}
          valor={valor}
          onCambio={cambiar}
          filas={campo.filas}
          placeholder={campo.placeholder}
          ayuda={campo.ayuda}
          error={error}
          resumen={describirDatos(campo.formato, valor)}
        />
      );
  }
}
