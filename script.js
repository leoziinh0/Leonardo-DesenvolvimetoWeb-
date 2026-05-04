// Pegando o formulário pelo ID
const form = document.getElementById("formContato");

// Envio
form.addEventListener("submit", function(event) {

    // Evita recarregar a página
    event.preventDefault();

    // Pegando valores dos campos
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // Verifica se os campos estão vazios
    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Verificação simples de e-mail
    if (!email.includes("@") || !email.includes(".")) {
        alert("Digite um e-mail válido!");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa o formulário
    form.reset();
});