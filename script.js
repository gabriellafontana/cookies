const botao = document.getElementById('botao');
const mensagem = document.getElementById('mensagem');

//array
const respostas = [
    'Você ganhou um cookie delicioso!',
    'Que pena, não foi dessa vez. Tente novamente!',
    'Voce tirou a cusca, nao ganha nada, mas pode ver a elvira!',

];
botao.addEventListener('click', () => {
    const indiceAleatorio = Math.floor(Math.random() * respostas.length);
    const respostaSorteada = respostas[indiceAleatorio];
    mensagem.textContent = respostaSorteada;
});
