const jogo = "Protocolo7";
const ano = 2026;
const genero = "plataforma futurista";
const heroi = "robô defeituoso";
const missao = "escapar do sistema e sobreviver";

document.getElementById("p1").textContent =
  jogo + " é um jogo de " + genero + ". Nele você controla um " + heroi + ".";

document.getElementById("p2").textContent =
  "A missão principal do personagem é " + missao + ".";

document.getElementById("t1").textContent = "Ação";
document.getElementById("tx1").textContent = "Fases com saltos, obstáculos e perigo.";

document.getElementById("t2").textContent = "História";
document.getElementById("tx2").textContent = "Um robô diferente tentando fugir.";

document.getElementById("t3").textContent = "Visual";
document.getElementById("tx3").textContent = "Cores em azul e preto para combinar com o tema.";

let idade = prompt("Digite sua idade:");
document.getElementById("idadeTexto").textContent = "Idade informada: " + idade + " anos.";

document.getElementById("btnNome").addEventListener("click", function () {
  let nomePessoa = document.getElementById("nome").value;
  document.getElementById("msg").textContent = "Bem-vindo ao jogo, " + nomePessoa + "!";
});

document.getElementById("temaBtn").addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    document.getElementById("temaBtn").textContent = "Tema Claro";
  } else {
    document.getElementById("temaBtn").textContent = "Tema Escuro";
  }
});

let anoAtual = new Date().getFullYear();

if (anoAtual == ano) {
  alert("Grande Lançamento do Protocolo7!");
}
