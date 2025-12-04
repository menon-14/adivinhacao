// 1. Inicializa o contador
let count = 0;

// 2. Seleciona os elementos-chave da página (o valor e todos os botões)
const valorElemento = document.getElementById('valor');
const botoes = document.querySelectorAll('.btn');

// 3. Adiciona um "ouvinte de evento" (event listener) a cada botão
botoes.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        // Pega a classe do botão clicado (ex: 'diminuir', 'aumentar', 'resetar')
        const classes = e.currentTarget.classList;

        // Verifica qual botão foi clicado e atualiza o contador
        if (classes.contains('diminuir')) {
            count--;
        } else if (classes.contains('aumentar')) {
            count++;
        } else {
            // Se não for aumentar nem diminuir, deve ser o resetar
            count = 0;
        }

        // Atualiza a cor do texto com base no valor
        if (count > 0) {
            valorElemento.style.color = 'green';
        }
        if (count < 0) {
            valorElemento.style.color = 'red';
        }
        if (count === 0) {
            valorElemento.style.color = '#333';
        }

        // Atualiza o texto do elemento HTML com o novo valor
        valorElemento.textContent = count;
    });
});