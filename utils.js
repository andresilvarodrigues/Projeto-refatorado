// Funções auxiliares puras: recebem dados e retornam resultados,
// sem acessar ou modificar elementos do DOM.

// Localiza a maior faixa que o valor informado consegue pagar.
export function encontrarFaixa(valorEmCentavos, tabela) {
  return tabela.find((faixa) => valorEmCentavos >= faixa.valor) ?? null;
}

// Soma o valor inserido ao valor negativo da tarifa para obter o troco.
// O cálculo é feito em centavos para evitar imprecisões de ponto flutuante.
export function calcularTrocoCentavos(valorInformado, valorDaFaixa) {
  return [valorInformado, -valorDaFaixa].reduce(
    (total, parcela) => total + parcela,
    0
  );
}

export function formatarReal(numero) {
  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function formatarRelogio(minutos) {
  const horas = String(Math.floor(minutos / 60)).padStart(2, "0");
  const minutosRestantes = String(minutos % 60).padStart(2, "0");

  return `${horas}:${minutosRestantes}`;
}

// Aceita valores digitados com vírgula ou ponto decimal.
export function lerValor(texto) {
  const valorLimpo = texto
    .trim()
    .replace("R$", "")
    .replace(/\s/g, "")
    .replace(",", ".");

  if (valorLimpo === "" || Number.isNaN(Number(valorLimpo))) {
    return NaN;
  }

  return Number(valorLimpo);
}
