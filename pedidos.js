const form = document.getElementById('form-pedido');
const mensagemSucesso = document.getElementById('mensagem-sucesso');

if (form) {
    

    form.addEventListener('submit', function(event) {
        
        // form fake, tem q recarrega a pag
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const sabor = document.getElementById('sabor').value;
        const quantidade = document.getElementById('quantidade').value;
        const mensagem = `Obrigado, ${nome}! Pedido de ${quantidade} cookies sabor ${sabor} foi registrado.`;

        mensagemSucesso.textContent = mensagem;

        form.reset();
    });
}