import { encontrarFaixa, calcularTrocoCentavos } from "./utils.js";

// Classe responsável pelas regras de negócio do parquímetro.
export class Parquimetro {
  constructor(valorInformado) {
    // Valores em centavos para evitar erros de ponto flutuante.
    // A tabela mantém as mesmas tarifas do exercício original.
    this.tabela = [
      { valor: 300, minutos: 120 },
      { valor: 175, minutos: 60 },
      { valor: 100, minutos: 30 }
    ];

    this.centavosInformados = Math.round(valorInformado * 100);
    this.faixa = encontrarFaixa(this.centavosInformados, this.tabela);
  }

  valorSuficiente() {
    return this.faixa !== null;
  }

  calcularTempo() {
    return this.valorSuficiente() ? this.faixa.minutos : 0;
  }

  calcularTroco() {
    if (!this.valorSuficiente()) {
      return 0;
    }

    return calcularTrocoCentavos(
      this.centavosInformados,
      this.faixa.valor
    ) / 100;
  }
}
