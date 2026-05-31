document.addEventListener('DOMContentLoaded', () => {
    // Card Interaction
    const cardTrigger = document.getElementById('card-trigger');
    let isOpen = false;

    cardTrigger.addEventListener('click', () => {
        if (!isOpen) {
            cardTrigger.classList.add('open');
            isOpen = true;
        } else {
            cardTrigger.classList.remove('open');
            isOpen = false;
        }
    });
});
