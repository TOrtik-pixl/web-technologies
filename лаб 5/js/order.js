const menu = document.querySelector('#menu');
const orderForm = document.querySelector('#order-form');
const emptyOrder = document.querySelector('#empty-order');
const orderDetails = document.querySelector('#order-details');
const orderRows = orderDetails.querySelectorAll('[data-order-category]');
const orderTotal = document.querySelector('#order-total');
const deliveryTime = document.querySelector('#delivery-time');
const selectedDishes = new Map();

function renderOrder() {
    emptyOrder.hidden = selectedDishes.size > 0;
    orderDetails.hidden = selectedDishes.size === 0;

    let total = 0;
    for (const row of orderRows) {
        const dish = selectedDishes.get(row.dataset.orderCategory);
        const description = row.querySelector('dd');
        const field = orderForm.elements.namedItem(row.dataset.orderCategory);

        description.textContent = dish ? `${dish.name} ${dish.price} ₽` : row.dataset.emptyText;
        field.value = dish?.keyword ?? '';
        field.disabled = !dish;
        total += dish?.price ?? 0;
    }
    orderTotal.textContent = `${total} ₽`;

    for (const card of menu.querySelectorAll('[data-dish]')) {
        const category = card.parentElement.dataset.category;
        const isSelected = selectedDishes.get(category)?.keyword === card.dataset.dish;
        card.classList.toggle('is-selected', isSelected);
        card.querySelector('button').setAttribute('aria-pressed', String(isSelected));
    }
}

menu.addEventListener('click', (event) => {
    const card = event.target.closest('button')?.closest('[data-dish]');
    if (!card) {
        return;
    }

    const dish = dishes.find((item) => item.keyword === card.dataset.dish);
    selectedDishes.set(dish.category, dish);
    renderOrder();
});

orderForm.addEventListener('change', (event) => {
    if (event.target.name === 'delivery_type') {
        const isScheduled = event.target.value === 'scheduled';
        deliveryTime.disabled = !isScheduled;
        deliveryTime.required = isScheduled;
    }
});

orderForm.addEventListener('reset', () => {
    selectedDishes.clear();
    renderOrder();
    deliveryTime.disabled = true;
    deliveryTime.required = false;
});

orderForm.addEventListener('formdata', (event) => {
    if (!orderForm.elements.subscribe.checked) {
        event.formData.set('subscribe', '0');
    }
});
