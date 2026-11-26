for (const filters of document.querySelectorAll('#menu .dish-filters')) {
    const buttons = filters.querySelectorAll('button[data-kind]');
    const category = filters.closest('section').querySelector('.dishes');

    filters.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-kind]');
        if (!button) {
            return;
        }

        const activeKind = button.classList.contains('active') ? null : button.dataset.kind;

        for (const filter of buttons) {
            const isActive = filter.dataset.kind === activeKind;
            filter.classList.toggle('active', isActive);
            filter.setAttribute('aria-pressed', String(isActive));
        }

        for (const card of category.querySelectorAll('.dish[data-kind]')) {
            card.hidden = activeKind !== null && card.dataset.kind !== activeKind;
        }
    });
}
