function createDishCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish';
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;

    const image = document.createElement('img');
    image.src = dish.image;
    image.alt = dish.name;

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = `${dish.price} ₽`;

    const name = document.createElement('p');
    name.className = 'name';
    name.textContent = dish.name;

    const weight = document.createElement('p');
    weight.className = 'weight';
    weight.textContent = dish.count;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Добавить';
    button.setAttribute('aria-label', `Добавить: ${dish.name}`);
    button.setAttribute('aria-pressed', 'false');

    card.append(image, price, name, weight, button);
    return card;
}

const sortedDishes = [...dishes].sort((first, second) => first.name.localeCompare(second.name, 'ru'));

for (const dish of sortedDishes) {
    const category = document.querySelector(`.dishes[data-category="${dish.category}"]`);
    category.append(createDishCard(dish));
}
