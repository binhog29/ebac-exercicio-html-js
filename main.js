// 3) e 4) Validação e exibição de mensagens

// Seleciona o formulário do documento
const form = document.getElementById('meu-formulario');
// Seleciona o elemento que vai exibir a mensagem de feedback
const mensagemFeedback = document.querySelector('.mensagem-feedback');

form.addEventListener('submit', function(e) {
    // Impede o comportamento padrão do formulário (que é recarregar a página)
    e.preventDefault();

    // Seleciona os campos de input
    const campoAInput = document.getElementById('campoA');
    const campoBInput = document.getElementById('campoB');

    // Converte os valores dos campos para números de ponto flutuante (números com casas decimais)
    const numeroA = parseFloat(campoAInput.value);
    const numeroB = parseFloat(campoBInput.value);

    // 3) Realiza a validação: o número B deve ser maior que o número A
    if (numeroB > numeroA) {
        // 4) Exibe mensagem positiva
        mensagemFeedback.innerHTML = `Formulário válido! O número <b>${numeroB}</b> é maior que o número <b>${numeroA}</b>.`;
        mensagemFeedback.className = 'mensagem-feedback success'; // Adiciona classe para estilização de sucesso

        // Limpa os campos após o sucesso
        campoAInput.value = '';
        campoBInput.value = '';

    } else {
        // 4) Exibe mensagem negativa
        mensagemFeedback.innerHTML = `Formulário inválido! O número <b>${numeroB}</b> precisa ser maior que o número <b>${numeroA}</b>.`;
        mensagemFeedback.className = 'mensagem-feedback error'; // Adiciona classe para estilização de erro
    }
});