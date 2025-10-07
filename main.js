document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os botões de toggle (os títulos das seções)
    const toggleButtons = document.querySelectorAll('.js-toggle-btn');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Encontra o contêiner do conteúdo associado ao botão clicado
            const content = button.nextElementSibling;
            
            // Alterna a classe 'visible' para mostrar ou esconder o conteúdo
            content.classList.toggle('visible');
        });
    });
});