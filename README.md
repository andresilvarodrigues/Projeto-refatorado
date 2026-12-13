# Simulador de Parquímetro — versão refatorada

Projeto do exercício do módulo 7, reorganizado com módulos ES, POO e métodos funcionais.

## Estrutura

- `index.html`: estrutura da interface.
- `styles.css`: estilos originais.
- `js/classes.js`: classe `Parquimetro` e regras de negócio.
- `js/utils.js`: funções auxiliares puras.
- `js/app.js`: integração dos módulos e eventos do DOM.

## Como executar

Como o projeto usa `import`/`export`, abra a pasta com um servidor local (por exemplo, Live Server no VS Code). Não abra o HTML diretamente pelo protocolo `file://`.

## Técnicas aplicadas

- `import` e `export` para modularização.
- Classe `Parquimetro` para manter a programação orientada a objetos.
- `find()` para localizar a tarifa aplicável.
- `map()` para organizar os botões de valores rápidos.
- `reduce()` para calcular o troco em centavos.
- `addEventListener()` para os eventos da interface.
- Cálculos em centavos para evitar imprecisão de ponto flutuante.

As tarifas e o comportamento funcional do exercício original foram preservados.
