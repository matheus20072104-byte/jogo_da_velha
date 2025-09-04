document.addEventListener("DOMContentLoaded",()=> {
    // elementos da tela inicial
    const telainicial= document.getElementById("tela-inicial");
    const startButton = document.getElementById("start-button");
    const player1Input = document.getElementById("Player1-input");
    const player2Input = document.getElementById("Player2-input");
    
    // elementos da tela do jogo
    const telajogo = document.getElementById("tela-jogo");
    const p1NameSpan = document.getElementById("p1-name");
    const p2NameSpan = document.getElementById("p2-name");
    const p1ScoreSpan = document.getElementById("p1-score");
    const p2ScoreSpan = document.getElementById("p2-score");
    const empatesScoreSpan = document.getElementById("empates-score");
    const statusRodada = document.getElementById("status-rodada");
    const celulas = document.querySelectorAll(".celula");
    const novaRodadabtn = document.getElementById("nova-rodada-btn");
    const reiniciarPartidaBtn = document.getElementById("reiniciar-partida-btn");

    // estado do jogo
    let jogadorAtual = "X";
    let tabuleiroState = ["","","","","","","","",""];
    let jogoAtivo = true;
    let nomesJogadores= {X:"jogador1", O:"jogador2"};
    let placar = {X: 0, O: 0, Empates: 0};
    const condicoesVitoria = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
        [0, 4, 8], [2, 4, 6] // diagonais
    ];
    // Função do jogo
    const iniciarPartida = () => {
        if (player1Input.value === "" || player2Input.value === "") {
            alert("Por favor, insira os nomes dos jogadores.");
            return;
        }
        
        nomesJogadores.X = player1Input.value;
        nomesJogadores.O = player2Input.value;
        

        p1NameSpan.textContent = nomesJogadores.X;
        p2NameSpan.textContent = nomesJogadores.O;
        

        telainicial.classList.remove("ativa");
        telajogo.classList.add("ativa");
        

        iniciarNovaRodada();
    }
    const iniciarNovaRodada = () => {
        jogoAtivo = true;
        jogadorAtual = "X";
        tabuleiroState = ["", "", "", "", "", "", "", "", ""];
        statusRodada.textContent = `É a vez de ${nomesJogadores[jogadorAtual]}`;
        celulas.forEach(celula => {
            celula.textContent = "";
            celula.classList.remove("X" , "O");
        });
    }

    const HandleClickCelula = (e) => {

        const celulaClicada = e.target;
        const celulaIndex = parseInt(celulaClicada.getAttribute("data-index"));
        
        if (tabuleiroState[celulaIndex] !== "" || !jogoAtivo) {
            return;
        }
        atualizarCelula(celulaClicada, celulaIndex);
        verificarResultado()
    }
    const atualizarCelula = (celula, index) => {
        tabuleiroState[index] = jogadorAtual;
        celula.textContent = jogadorAtual;
        celula.classList.add(jogadorAtual);
    }
const verificarResultado = () => {
    let rodadaVencida = false;
    for (let i=0;i<condicoesVitoria.length;i++) {
        const condicao = condicoesVitoria[i]
        const a = tabuleiroState[condicao[0]];
        const b = tabuleiroState[condicao[1]];
        const c = tabuleiroState[condicao[2]];
        if (a === "" || b === "" || c === "") {
            continue;
        }
        if (a === b && b === c) {
            rodadaVencida = true;
            break;
        }
    }
    if (rodadaVencida) {
        statusRodada.textContent = ` O jogador ${nomesJogadores[jogadorAtual]} venceu!`
        placar[jogadorAtual]++
        atualizarPlacar();
        jogoAtivo = false
        return;
    }
    if (!tabuleiroState.includes("")) {
        statusRodada.textContent = "Empate!";
        placar.Empates++
        atualizarPlacar();
        jogoAtivo = false;
        return;
    }
    trocarJogador();
}
    const atualizarPlacar = () => {
        p1ScoreSpan.textContent = placar.X;
        p2ScoreSpan.textContent = placar.O;
        empatesScoreSpan.textContent = placar.Empates;
    }
    const trocarJogador = () => {
        if (jogadorAtual === "X") {
            jogadorAtual = "O";
        } else {
            jogadorAtual = "X";
        }
        statusRodada.textContent = `É a vez de ${nomesJogadores[jogadorAtual]}`;
    }  
    const reiniciarPartida = () => {
        placar = {X: 0, O: 0, Empates: 0};
        atualizarPlacar();
        player1Input.value = "";
        player2Input.value = "";
        telajogo.classList.remove("ativa");
        telainicial.classList.add("ativa");
    }
    // ações dos botões
    startButton.addEventListener("click", iniciarPartida);
    celulas.forEach(celula => celula.addEventListener("click", HandleClickCelula));
    novaRodadabtn.addEventListener("click", iniciarNovaRodada)
    reiniciarPartidaBtn.addEventListener("click", reiniciarPartida);
});
