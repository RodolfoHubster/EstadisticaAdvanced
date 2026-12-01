/**
 * Construcción del procedimiento paso a paso de intervalos y pruebas de hipótesis.
 * Cada calculadora aporta la sustitución numérica de sus fórmulas; aquí se arman
 * los pasos comunes: nivel de confianza, valores críticos, regla de decisión y valor p.
 */
import type { PasoProcedimiento } from '../../../components/MathResults/tipos';
import { formatearValorP, type Formateador } from '../../../utils/formato';
import type { Distribucion, IntervaloConfianza, ResultadoPrueba, TipoPrueba } from '../../../utils/math/tipos';

export type Pasos = (f: Formateador) => PasoProcedimiento[];

/** Fórmula general y su sustitución numérica; el valor resultante lo añade el constructor. */
export interface CalculoDetallado {
  formula: string;
  sustitucion: (f: Formateador) => string;
}

/** Número tal como lo capturó el usuario, entre paréntesis si es negativo. */
export function dato(valor: number): string {
  return valor < 0 ? `(${valor})` : String(valor);
}

/** Valor calculado con la precisión elegida, entre paréntesis si es negativo. */
export function valor(f: Formateador, numero: number): string {
  return numero < 0 ? `(${f(numero)})` : f(numero);
}

/** Probabilidades como 0.05 o 0.025, sin ceros sobrantes ni errores de redondeo binario. */
export function probabilidad(numero: number): string {
  return String(Number(numero.toFixed(6)));
}

/** Valor p como relación: "p = 0.0312" o "p < 0.0001". */
export function textoP(valorP: number): string {
  return valorP < 0.0001 ? 'p < 0.0001' : `p = ${formatearValorP(valorP)}`;
}

/** Continuación de una igualdad con el valor p: "= 0.0312" o "< 0.0001". */
export function igualdadP(valorP: number): string {
  return valorP < 0.0001 ? '< 0.0001' : `= ${formatearValorP(valorP)}`;
}

/** Expresiones "fórmula = sustitución = valor" de un cálculo detallado. */
export function expresionesCalculo(calculo: CalculoDetallado, resultado: number, f: Formateador): string[] {
  return [calculo.formula, `= ${calculo.sustitucion(f)}`, `= ${f(resultado)}`];
}

/** Notación del valor crítico con su probabilidad y grados de libertad. */
export function notacionCritico(distribucion: Distribucion, area: number): string {
  const a = probabilidad(area);
  switch (distribucion.tipo) {
    case 'normal':
      return `z_{${a}}`;
    case 't':
      return `t_{${a}, ${distribucion.gl}}`;
    case 'chi2':
      return `χ^{2}_{${a}, ${distribucion.gl}}`;
    case 'f':
      return `f_{${a}}(${distribucion.gl1}, ${distribucion.gl2})`;
  }
}

/** Variable aleatoria de referencia para escribir el valor p. */
function variableReferencia(distribucion: Distribucion): string {
  switch (distribucion.tipo) {
    case 'normal':
      return 'Z';
    case 't':
      return `T_{${distribucion.gl}}`;
    case 'chi2':
      return `χ^{2}_{${distribucion.gl}}`;
    case 'f':
      return `F_{${distribucion.gl1}, ${distribucion.gl2}}`;
  }
}

function nombreDistribucion(distribucion: Distribucion): string {
  switch (distribucion.tipo) {
    case 'normal':
      return 'normal estándar';
    case 't':
      return `t de Student con ν = ${distribucion.gl} grados de libertad`;
    case 'chi2':
      return `ji-cuadrada con ν = ${distribucion.gl} grados de libertad`;
    case 'f':
      return `F con ν₁ = ${distribucion.gl1} y ν₂ = ${distribucion.gl2} grados de libertad`;
  }
}

/* -------------------------------------------------------------------------- */
/* Intervalos de confianza                                                     */
/* -------------------------------------------------------------------------- */

export interface DetalleIntervalo {
  /** Pasos previos propios de la técnica (por ejemplo, la varianza combinada). */
  previos?: Pasos;
  /** Cálculo del estimador puntual a partir de los datos. */
  estimador?: CalculoDetallado;
  errorEstandar?: CalculoDetallado;
  /** Límites para intervalos no simétricos (varianza y cociente de varianzas). */
  limites?: { inferior: CalculoDetallado; superior: CalculoDetallado };
}

export function pasosIntervalo(
  ic: IntervaloConfianza,
  parametro: string,
  simboloEstimador: string,
  detalle: DetalleIntervalo = {},
): Pasos {
  return (f) => {
    const alfa = 1 - ic.nivelConfianza;
    const pasos: PasoProcedimiento[] = [
      {
        titulo: 'Nivel de confianza',
        expresiones: [`1 − α = ${probabilidad(ic.nivelConfianza)}`, `α = ${probabilidad(alfa)},  α/2 = ${probabilidad(alfa / 2)}`],
      },
      ...(detalle.previos?.(f) ?? []),
      {
        titulo: 'Estimador puntual',
        expresiones: !detalle.estimador
          ? [`${simboloEstimador} = ${f(ic.estimador)}`]
          : detalle.estimador.formula
            ? expresionesCalculo({ ...detalle.estimador, formula: `${simboloEstimador} = ${detalle.estimador.formula}` }, ic.estimador, f)
            : [`${simboloEstimador} = ${detalle.estimador.sustitucion(f)}`, `= ${f(ic.estimador)}`],
      },
    ];

    const { distribucion, valoresCriticos } = ic;
    if (distribucion.tipo === 'normal' || distribucion.tipo === 't') {
      const critico = valoresCriticos[0];
      const nombreCritico = notacionCritico(distribucion, alfa / 2);
      pasos.push({
        titulo: 'Valor crítico',
        expresiones: [`${nombreCritico} = ${f(critico)}`],
        texto: `Valor de la distribución ${nombreDistribucion(distribucion)} que deja un área de ${probabilidad(alfa / 2)} a su derecha.`,
      });
      if (detalle.errorEstandar && ic.errorEstandar !== undefined) {
        pasos.push({ titulo: 'Error estándar', expresiones: expresionesCalculo(detalle.errorEstandar, ic.errorEstandar, f) });
      }
      if (ic.errorEstandar !== undefined && ic.margenError !== undefined) {
        pasos.push({
          titulo: 'Margen de error',
          expresiones: [`E = ${nombreCritico} · EE`, `= ${f(critico)} × ${f(ic.errorEstandar)}`, `= ${f(ic.margenError)}`],
        });
      }
      pasos.push({
        titulo: 'Intervalo de confianza',
        expresiones: [
          `${simboloEstimador} ± E = ${valor(f, ic.estimador)} ± ${f(ic.margenError ?? (ic.limiteSuperior - ic.limiteInferior) / 2)}`,
          `${f(ic.limiteInferior)} < ${parametro} < ${f(ic.limiteSuperior)}`,
        ],
      });
      return pasos;
    }

    // Intervalos basados en χ² o F: dos valores críticos distintos y límites no simétricos.
    const [c1, c2] = valoresCriticos;
    pasos.push({
      titulo: 'Valores críticos',
      expresiones:
        distribucion.tipo === 'chi2'
          ? [`${notacionCritico(distribucion, alfa / 2)} = ${f(c1)}`, `${notacionCritico(distribucion, 1 - alfa / 2)} = ${f(c2)}`]
          : [
              `${notacionCritico(distribucion, alfa / 2)} = ${f(c1)}`,
              `${notacionCritico({ tipo: 'f', gl1: distribucion.gl2, gl2: distribucion.gl1 }, alfa / 2)} = ${f(c2)}`,
            ],
      texto: `Valores de la distribución ${nombreDistribucion(distribucion)}.`,
    });
    if (detalle.limites) {
      pasos.push(
        { titulo: 'Límite inferior', expresiones: expresionesCalculo(detalle.limites.inferior, ic.limiteInferior, f) },
        { titulo: 'Límite superior', expresiones: expresionesCalculo(detalle.limites.superior, ic.limiteSuperior, f) },
      );
    }
    pasos.push({ titulo: 'Intervalo de confianza', expresiones: [`${f(ic.limiteInferior)} < ${parametro} < ${f(ic.limiteSuperior)}`] });
    return pasos;
  };
}

/* -------------------------------------------------------------------------- */
/* Pruebas de hipótesis                                                        */
/* -------------------------------------------------------------------------- */

export interface DetallePrueba {
  previos?: Pasos;
  errorEstandar?: CalculoDetallado;
  /** Cálculo del estadístico de prueba. */
  estadistico?: CalculoDetallado;
}

/** Región de rechazo escrita con el símbolo del estadístico. */
export function textoRegion(simbolo: string, prueba: Pick<ResultadoPrueba, 'tipo' | 'valoresCriticos' | 'distribucion'>, f: Formateador): string {
  const { tipo, valoresCriticos, distribucion } = prueba;
  const simetrica = distribucion.tipo === 'normal' || distribucion.tipo === 't';
  if (tipo === 'bilateral') {
    return simetrica
      ? `|${simbolo}| > ${f(Math.abs(valoresCriticos[1]))}`
      : `${simbolo} < ${f(valoresCriticos[0])}  o  ${simbolo} > ${f(valoresCriticos[1])}`;
  }
  return tipo === 'derecha' ? `${simbolo} > ${f(valoresCriticos[0])}` : `${simbolo} < ${valor(f, valoresCriticos[0])}`;
}

function textoValorP(simbolo: string, prueba: ResultadoPrueba, f: Formateador): string {
  const variable = variableReferencia(prueba.distribucion);
  const x = valor(f, prueba.estadistico);
  const simetrica = prueba.distribucion.tipo === 'normal' || prueba.distribucion.tipo === 't';
  const formas: Record<TipoPrueba, string> = {
    derecha: `p = P(${variable} > ${x})`,
    izquierda: `p = P(${variable} < ${x})`,
    bilateral: simetrica
      ? `p = 2 · P(${variable} > |${simbolo}|)`
      : `p = 2 · mín[P(${variable} < ${x}), P(${variable} > ${x})]`,
  };
  return formas[prueba.tipo];
}

export function pasosPrueba(prueba: ResultadoPrueba, simbolo: string, detalle: DetallePrueba = {}): Pasos {
  return (f) => {
    const pasos: PasoProcedimiento[] = [
      {
        titulo: 'Planteamiento',
        texto: `Se fijan las hipótesis (mostradas arriba) y el nivel de significancia α = ${prueba.alfa}. La prueba es ${
          prueba.tipo === 'bilateral' ? 'bilateral' : prueba.tipo === 'derecha' ? 'de cola derecha' : 'de cola izquierda'
        }.`,
      },
      ...(detalle.previos?.(f) ?? []),
    ];
    if (detalle.errorEstandar && prueba.errorEstandar !== undefined) {
      pasos.push({ titulo: 'Error estándar', expresiones: expresionesCalculo(detalle.errorEstandar, prueba.errorEstandar, f) });
    }
    pasos.push({
      titulo: 'Estadístico de prueba',
      expresiones: detalle.estadistico
        ? expresionesCalculo(detalle.estadistico, prueba.estadistico, f)
        : [`${simbolo} = ${f(prueba.estadistico)}`],
      texto: `Bajo H₀ sigue una distribución ${nombreDistribucion(prueba.distribucion)}.`,
    });
    pasos.push(...pasosDecision(prueba, simbolo, f));
    return pasos;
  };
}

/** Región de rechazo, valor p y decisión; se reutiliza en las pruebas de las unidades II a IV. */
export function pasosDecision(prueba: ResultadoPrueba, simbolo: string, f: Formateador): PasoProcedimiento[] {
  const area = prueba.tipo === 'bilateral' ? prueba.alfa / 2 : prueba.alfa;
  return [
    {
      titulo: 'Región de rechazo',
      expresiones: [`Rechazar H_{0} si ${textoRegion(simbolo, prueba, f)}`],
      texto: `Los valores críticos dejan un área de ${probabilidad(area)} en ${prueba.tipo === 'bilateral' ? 'cada cola' : 'la cola correspondiente'}.`,
    },
    {
      titulo: 'Valor p',
      expresiones: [textoValorP(simbolo, prueba, f), igualdadP(prueba.valorP)],
    },
    {
      titulo: 'Decisión',
      expresiones: [
        prueba.rechazarH0
          ? `${textoP(prueba.valorP)} ≤ α = ${prueba.alfa}  ⇒  se rechaza H_{0}`
          : `${textoP(prueba.valorP)} > α = ${prueba.alfa}  ⇒  no se rechaza H_{0}`,
      ],
      texto: prueba.rechazarH0
        ? 'El estadístico cae en la región de rechazo; ambos criterios coinciden.'
        : 'El estadístico no cae en la región de rechazo; ambos criterios coinciden.',
    },
  ];
}
