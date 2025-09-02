const botao = document.getElementById('botao');
const mensagem = document.getElementById('mensagem');

const respostas = [
    'Você ganhou um cookie delicioso!',
    'Que pena, não foi dessa vez. Tente novamente!',
    'Você tirou a Cusca, não ganha nada, mas pode ver a Elvira ( em algum momento ela vai aparecer, ainda nao consegui colocar ela:(!'];

botao.addEventListener('click', () => {
    const indiceAleatorio = Math.floor(Math.random() * respostas.length);
    const respostaSorteada = respostas[indiceAleatorio];
    
    mensagem.textContent = respostaSorteada;
    mensagem.style.opacity = '0';
    
    setTimeout(() => {
        mensagem.style.opacity = '1';
    }, 100);
});
