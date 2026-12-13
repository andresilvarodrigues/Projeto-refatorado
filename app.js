import { Parquimetro } from "./classes.js";
import {
  formatarReal,
  formatarRelogio,
  lerValor
} from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-parquimetro");
  const campoValor = document.getElementById("valor");
  const visor = document.getElementById("visor");
  const tempo = document.getElementById("tempo");
  const mensagem = document.getElementById("mensagem");

  // map() transforma os botões em uma lista de dados que será usada
  // para registrar os eventos, sem manipular o HTML diretamente.
  const atalhos = Array.from(document.querySelectorAll("[data-valor]"))
    .map((botao) => ({
      botao,
      valor: botao.dataset.valor
    }));

  function mostrar(estado, relogio, texto) {
    visor.className = `visor ${estado}`;
    tempo.textContent = relogio;
    mensagem.innerHTML = texto;
  }

  function calcular() {
    const valor = lerValor(campoValor.value);

    if (Number.isNaN(valor) || valor < 0) {
      mostrar("erro", "--:--", "Informe um valor válido, como 1,75.");
      return;
    }

    const parquimetro = new Parquimetro(valor);

    if (!parquimetro.valorSuficiente()) {
      mostrar("erro", "--:--", "Valor insuficiente. O mínimo é R$&nbsp;1,00.");
      return;
    }

    const troco = parquimetro.calcularTroco();
    const minutos = parquimetro.calcularTempo();

    const textoTroco = troco > 0
      ? `Troco: <strong>${formatarReal(troco)}</strong>`
      : "Sem troco.";

    mostrar(
      "ok",
      formatarRelogio(minutos),
      `Você pode ficar <strong>${minutos} minutos</strong>.<br>${textoTroco}`
    );
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    calcular();
  });

  atalhos.forEach(({ botao, valor }) => {
    botao.addEventListener("click", () => {
      campoValor.value = valor;
      calcular();
      campoValor.focus();
    });
  });

  // Testes simples das funções auxiliares no console.
  console.log("Teste lerValor:", lerValor("1,75"));
  console.log("Teste formatarReal:", formatarReal(1.5));
  console.log("Teste formatarRelogio:", formatarRelogio(90));
});
