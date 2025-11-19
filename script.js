function enviarFormulario(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = `Obrigado, ${nome}! Em breve você receberá novidades da GameBox.`;

    mensagem.style.opacity = 1;

    setTimeout(() => {
        mensagem.style.opacity = 0;
    }, 5000);
}
