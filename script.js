// Seleciona todos os cards
const cards = document.querySelectorAll('.card');

// Adiciona um "ouvidor" de clique em cada card
cards.forEach(card => {
    card.addEventListener('click', () => {
        // Quando um card for clicado:
        
        // 1. Remove a classe 'active' de todos os outros
        removeActiveClasses();
        
        // 2. Adiciona a classe 'active' só no que foi clicado
        card.classList.add('active');
    });
});

// Função para limpar 'active' de todos os cards
function removeActiveClasses() {
    cards.forEach(card => {
        card.classList.remove('active');
    });
}