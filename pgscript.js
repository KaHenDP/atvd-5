// Número aleatório entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
let tentativasRestantes = 10;

// Elementos da página
const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Exibe as tentativas iniciais
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

btnChutar.addEventListener("click", () => {
    
    const palpite = Number(inputPalpite.value);

    // Validação do palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    // Verifica se acertou
    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        btnChutar.disabled = true;
        inputPalpite.disabled = true;
    }
    // Verifica se perdeu
    else if (tentativasRestantes === 0) {
        mensagem.textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        btnChutar.disabled = true;
        inputPalpite.disabled = true;
    }
    // Dá dicas
    else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior.";
    }
    else {
        mensagem.textContent = "O número secreto é menor.";
    }

    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    inputPalpite.value = "";
    inputPalpite.focus();
});