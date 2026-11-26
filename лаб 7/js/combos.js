const lunchCombos = [
    ['soup', 'main', 'starter', 'drink'],
    ['soup', 'main', 'drink'],
    ['soup', 'starter', 'drink'],
    ['main', 'starter', 'drink'],
    ['main', 'drink'],
];

const comboCategories = {
    soup: { label: 'Суп', image: 'images/menu/gazpacho.jpg' },
    main: { label: 'Главное блюдо', image: 'images/menu/shrimp-pasta.jpg' },
    starter: { label: 'Салат', image: 'images/menu/caprese.jpg' },
    drink: { label: 'Напиток', image: 'images/orange_juise.jpg' },
    dessert: { label: 'Десерт', image: 'images/menu/cheesecake.jpg' },
};

function createComboDish(category) {
    const { label, image: imagePath } = comboCategories[category];
    const figure = document.createElement('figure');
    figure.className = 'combo-dish';

    const image = document.createElement('img');
    image.src = imagePath;
    image.alt = '';

    const caption = document.createElement('figcaption');
    caption.textContent = label;
    figure.append(image, caption);
    return figure;
}

const comboGrid = document.querySelector('.combo-grid');

for (const categories of lunchCombos) {
    const combo = document.createElement('div');
    combo.className = 'combo';
    combo.append(...categories.map(createComboDish));
    comboGrid.append(combo);
}

const dessertNote = document.createElement('div');
dessertNote.className = 'combo';
const dessert = createComboDish('dessert');
const note = document.createElement('small');
note.textContent = '(Можно добавить к любому заказу)';
dessert.querySelector('figcaption').append(note);
dessertNote.append(dessert);
comboGrid.append(dessertNote);

function getComboError(selection) {
    const categories = [...selection.keys()].filter((category) => category !== 'dessert');
    const isValidCombo = lunchCombos.some((combo) =>
        categories.length === combo.length && combo.every((category) => selection.has(category)));

    if (isValidCombo) {
        return '';
    }
    if (selection.size === 0) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }
    if (lunchCombos.some((combo) =>
        !selection.has('drink') && combo.length === categories.length + 1
        && categories.every((category) => combo.includes(category)))) {
        return 'Выберите напиток';
    }
    if (selection.has('soup')) {
        return 'Выберите главное блюдо/салат/стартер';
    }
    if (selection.has('starter')) {
        return 'Выберите суп или главное блюдо';
    }
    return 'Выберите главное блюдо';
}

function showOrderNotice(message) {
    const dialog = document.createElement('dialog');
    dialog.className = 'order-notice';
    dialog.setAttribute('aria-labelledby', 'order-notice-message');

    const text = document.createElement('p');
    text.id = 'order-notice-message';
    text.textContent = message;

    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Окей 👌';
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove(), { once: true });

    dialog.append(text, close);
    document.body.append(dialog);
    dialog.showModal();
}

orderForm.addEventListener('submit', (event) => {
    const error = getComboError(selectedDishes);
    if (error) {
        event.preventDefault();
        showOrderNotice(error);
    } else if (!orderForm.reportValidity()) {
        event.preventDefault();
    }
});
