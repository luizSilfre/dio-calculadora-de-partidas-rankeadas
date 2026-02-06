# 🏆 Calculadora de Partidas Rankeadas

Projeto desenvolvido como parte da **Formação em Lógica de Programação** da DIO, no módulo **Trabalhando com Funções**.

O objetivo deste desafio é aplicar, de forma prática, os principais fundamentos da lógica de programação, transformando regras claras de negócio em código simples, legível e funcional.

------

## 📌 Descrição do Desafio

Criar uma solução que:

- Receba a quantidade de **vitórias** e **derrotas** de um jogador
- Calcule o **saldo de vitórias** (vitórias - derrotas)
- Determine o **nível do herói** com base nesse saldo
- Exiba uma mensagem final com o resultado

------

## 🧠 Conceitos Utilizados

Neste projeto foram aplicados os seguintes conceitos:

- Variáveis
- Operadores aritméticos e relacionais
- Estruturas de decisão (`if / else if / else`)
- Funções
- Template Strings
- Organização e clareza de código

Esses fundamentos são essenciais para qualquer linguagem de programação e servem como base para projetos mais complexos.

------

## 📊 Regras de Classificação do Herói

O nível do herói é definido de acordo com o **saldo de vitórias**:

| Saldo de Vitórias | Nível    |
| ----------------- | -------- |
| ≤ 10              | Ferro    |
| 11 – 20           | Bronze   |
| 21 – 50           | Prata    |
| 51 – 80           | Ouro     |
| 81 – 90           | Diamante |
| 91 – 100          | Lendário |
| ≥ 101             | Imortal  |

------

## 🛠️ Funcionamento da Solução

A solução foi dividida em funções para facilitar a leitura, reutilização e manutenção do código.

### 1️⃣ Função para cálculo do saldo de vitórias

```javascript
function winLooseRatio(win, loose){
  let wlr = (win - loose);
  return wlr;
}
```

### 2️⃣ Função para definição do ranking

```javascript
function getRanking(wlr){
  let ranking = "Noob";
  if (wlr <= 10) {
    ranking = "Ferro";
  } else if ((wlr > 10) && (wlr <= 20)) {
    ranking = "Bronze";
  } else if ((wlr > 20) && (wlr <= 50)) {
    ranking = "Prata";
  } else if ((wlr > 50) && (wlr <= 80)) {
    ranking = "Ouro";
  } else if ((wlr > 80) && (wlr <= 90)) {
    ranking = "Diamante";
  } else if ((wlr > 90) && (wlr <= 100)) {
    ranking = "Lendário";
  } else if (wlr > 100) {
    ranking = "Imortal";
  }
  return ranking;
}
```

### 3️⃣ Execução do programa

```javascript
let userName = "NinjaJiraya";
let userWLR = winLooseRatio(125, 25);
let userRanking = getRanking(userWLR);

console.log(`O Herói **${userName}** tem **${userWLR}** vitórias de saldo, e está no nível **${userRanking}**.`);
```

------

## 📤 Saída Esperada

```
O Herói NinjaJiraya tem 100 vitórias de saldo, e está no nível Lendário.
```

------

## 📁 Estrutura do Repositório

```
📦 calculadora-partidas-rankeadas
 ┣ 📜 index.js
 ┗ 📜 README.md
```

------

## 🎯 Aprendizados

Este desafio reforçou a importância de:

- Pensar na lógica antes de codificar
- Utilizar funções para organizar responsabilidades
- Traduzir regras de negócio em código claro
- Resolver problemas independentemente da linguagem

Quem domina os fundamentos, transita entre linguagens com muito mais segurança.

------

## 🙏 Agradecimentos

Agradeço à **DIO** pela formação e pelos desafios práticos que incentivam o aprendizado contínuo e a construção de um portfólio sólido no GitHub.

------

## 👨‍💻 Autor

**Luiz Freitas**
Desenvolvedor de Software
Em constante evolução 🚀