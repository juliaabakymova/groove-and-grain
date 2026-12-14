document.addEventListener('DOMContentLoaded', () => {
    
    // Элементы модалки
    const modalOverlay = document.getElementById('filterModal');
    const openBtn = document.querySelector('.btn--filter');
    const closeBtn = document.getElementById('closeModal');
    const applyBtn = document.getElementById('applyFilters');
    const resetBtn = document.getElementById('resetFilters');
    
    // Элементы каталога
    const catalogGrid = document.querySelector('.catalog__grid');
    const countElement = document.querySelector('.catalog-header__count');
    const allRadioInputs = document.querySelectorAll('.filter-option input[type="radio"]');

    // Элементы ползунка
    const priceInput = document.getElementById('priceInput');
    const priceValue = document.getElementById('priceValue');
    const priceThumb = document.getElementById('priceThumb');

    // Открытие/закрытие
    if (openBtn) openBtn.addEventListener('click', () => modalOverlay.classList.add('active'));
    if (closeBtn) closeBtn.addEventListener('click', () => modalOverlay.classList.remove('active'));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    // Движение ползунка
    function updatePrice() {
        if (!priceInput) return;
        const val = parseInt(priceInput.value);
        const min = parseInt(priceInput.min);
        const max = parseInt(priceInput.max);
        
        const percent = ((val - min) / (max - min)) * 100;
        
        // Двигаем бегунок и меняем цифру над ним
        priceThumb.style.left = percent + '%';
        priceValue.textContent = val;
    }

    if (priceInput) {
        priceInput.addEventListener('input', updatePrice);
        updatePrice(); // При загрузке ставим на место
    }

    // Сброс
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            allRadioInputs.forEach(input => input.checked = false);
            if (priceInput) {
                priceInput.value = 500;
                updatePrice();
            }
        });
    }

    // Показать + рандом + счетчик
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            
            // Перемешиваем карточки
            const cards = Array.from(catalogGrid.children);
            for (let i = cards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [cards[i], cards[j]] = [cards[j], cards[i]];
            }
            catalogGrid.innerHTML = '';
            cards.forEach(card => catalogGrid.appendChild(card));

            // Меняем число
            const randomCount = Math.floor(Math.random() * 11) + 5; 
            if (countElement) countElement.textContent = `Найдено: ${randomCount}`;
        });
    }
});