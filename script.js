const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const botoes = document.getElementById("botoes");
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

let confettiPieces = [];

function criarTelaInicio() {
  titulo.textContent = "";
  texto.textContent = "";
  botoes.innerHTML = "";

  const botao = document.createElement("button");
  botao.textContent = "Começar";
  botao.onclick = telaTrilha;
  botoes.appendChild(botao);
}

function telaTrilha() {
  titulo.textContent = "";
  texto.textContent = "Certa manhã, minha amiga me chama para fazer uma trilha até uma cachoeira, mas, quando chegamos, há dois caminhos e não sabemos qual escolher.";
  botoes.innerHTML = "";

  criarBotao("Direita", telaDireita);
  criarBotao("Esquerda", telaEsquerda);
}

function telaDireita() {
  texto.textContent = "Após uma longa caminhada, vocês se deparam com uma ponte que parece estar abandonada.";
  botoes.innerHTML = "";

  criarBotao("Atravessar a ponte", telaPonte);
  criarBotao("Voltar para o início da trilha", telaTrilha);
}

function telaPonte() {
  texto.textContent = "Após atravessar a ponte, o caminho parece ficar mais estreito, cheio de galhos que arranham os braços, com pedras soltas e pouco sol.";
  botoes.innerHTML = "";

  criarBotao("Continuar a trilha", telaMatoFechado);
  criarBotao("Voltar para o início da trilha", telaTrilha);
}

function telaMatoFechado() {
  texto.textContent = "Após alguns minutos andando, ficaram encurraladas pelo mato, ali já não havia mais trilha, a única opção será voltar.";
  botoes.innerHTML = "";

  criarBotao("Voltar para o início da trilha", telaTrilha);
}

function telaEsquerda() {
  texto.textContent = "O caminho parece seguro, cheio de flores, borboletas e um caminho bem iluminado.";
  botoes.innerHTML = "";

  criarBotao("Continuar andando", telaRiacho);
  criarBotao("Voltar para o início da trilha", telaTrilha);
}

function telaRiacho() {
  texto.textContent = "Após alguns minutos de caminhada, se deparam com um riacho, e a única opção é atravessar ele.";
  botoes.innerHTML = "";

  criarBotao("Atravessar o riacho", telaFinalProxima);
  criarBotao("Desistir e tentar o outro caminho", telaTrilha);
}

function telaFinalProxima() {
  texto.textContent = "Após atravessar o riacho e caminhar por mais alguns minutos, elas percebem que o mato está acabando e que provavelmente estão perto da cachoeira.";
  botoes.innerHTML = "";

  criarBotao("Ir até o fim do mato, para descobrir onde chegará", telaFinal);
  criarBotao("Desistir, e voltar para o início", telaTrilha);
}

function telaFinal() {
  texto.textContent = "Parabéns, você chegou até a cachoeira! Obrigado por ajudar nesse percurso.";
  botoes.innerHTML = "";

  criarBotao("Voltar para o início da trilha", telaTrilha);
  iniciarConfete();
}

function criarBotao(textoBtn, acao) {
  const botao = document.createElement("button");
  botao.textContent = textoBtn;
  botao.onclick = acao;
  botoes.appendChild(botao);
}

// --- ANIMAÇÃO DE CONFETE ---
function iniciarConfete() {
  confettiCanvas.style.display = "block";
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  confettiPieces = Array.from({ length: 150 }, criarConfete);
  animarConfete();
  setTimeout(() => (confettiCanvas.style.display = "none"), 5000);
}

function criarConfete() {
  return {
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 10 + 10,
    color: `hsl(${Math.random() * 360}, 100%, 60%)`,
    tilt: Math.random() * 10 - 10,
  };
}

function animarConfete() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p) => {
    ctx.beginPath();
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.r, p.r);
    ctx.fill();
    p.y += 2;
    p.x += Math.sin(p.d);
    if (p.y > confettiCanvas.height) p.y = -10;
  });
  requestAnimationFrame(animarConfete);
}

criarTelaInicio();
