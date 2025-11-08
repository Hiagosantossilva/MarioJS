const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

// Para ajustar o pulo: altere a propriedade `bottom` nos keyframes
// `@keyframes jump` em `css/style.css` (pico do pulo) e ajuste a duração
// da animação aqui (setTimeout) para combinar com o tempo CSS.
const jump = () => {
        mario.classList.add('jump');
    setTimeout(() => {
        mario.classList.remove('jump')
    }, 600); // sincronizado com animation: jump 600ms
}

const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;
    const marioPosition =  +window.getComputedStyle(mario).bottom.replace('px', '');

    console.log(marioPosition)

    // Ajustei o limiar de colisão para combinar com o pulo médio (antes 80 -> 120)
    // Agora está levemente reduzido em relação ao pulo máximo anterior.
    if(pipePosition <= 130 && pipePosition > 0 && marioPosition < 100) {
        pipe.style.animation = 'none';
        pipe.style.left =  `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom =  `${marioPosition}px`;

        mario.src = './mario-jump-images/game-over.png'
        mario.style.width='75px';
        mario.style.marginLeft = '50px'

        clearInterval(loop)
    }
}, 10)

document.addEventListener('keydown', jump)