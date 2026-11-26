const dishesApiUrl = 'https://edu.std-900.ist.mospolytech.ru/labs/api/dishes';
const dishCategories = {
    soup: 'soup',
    main: 'main',
    'main-course': 'main',
    starter: 'starter',
    salad: 'starter',
    drink: 'drink',
    beverage: 'drink',
    dessert: 'dessert',
};

let dishes = [];

async function loadDishes() {
    const response = await fetch(dishesApiUrl, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) {
        throw new Error(`Ошибка API: HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('API вернул данные в неожиданном формате');
    }

    return data.map((dish) => {
        if (!dish || !Object.hasOwn(dishCategories, dish.category)
            || typeof dish.keyword !== 'string' || typeof dish.name !== 'string'
            || typeof dish.image !== 'string' || typeof dish.kind !== 'string'
            || !Number.isFinite(dish.price)) {
            throw new Error('API вернул блюдо в неожиданном формате');
        }

        return { ...dish, category: dishCategories[dish.category] };
    });
}
