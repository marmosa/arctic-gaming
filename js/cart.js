let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
    const existingProduct = cart.find((item) =>
        item.id === product.id
    );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
}

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function renderCart() {
    cartItems.textContent = "";

    if (cart.length === 0) {
        cartItems.textContent = "Your shopping cart is empty.";
        cartTotal.textContent = "0 NOK";
        return;
    }
    cart.forEach((product) => {
    const item = document.createElement("article");
    item.classList.add("cart-item");

    const image = document.createElement("img");
    image.classList.add("cart-item__image");
    image.src = product.image;
    image.alt = product.name;

    const name = document.createElement("h3");
    name.classList.add("cart-item__name");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.classList.add("cart-item__price");
    price.textContent = product.price + " NOK";
const quantity = document.createElement("input");
quantity.classList.add("cart-item__quantity");
quantity.type = "number";
quantity.min = "1";
quantity.step = "1";
quantity.value = product.quantity;
quantity.setAttribute("aria-label", "Quantity for " + product.name);

const removeButton = document.createElement("button");
removeButton.classList.add("cart-item__remove");
removeButton.type = "button";
removeButton.textContent = "Remove";
quantity.addEventListener("change", () => {
    const newQuantity = Number(quantity.value);

    if (Number.isInteger(newQuantity) && newQuantity >= 1) {
        product.quantity = newQuantity;
        saveCart();
    }

    renderCart();
});

removeButton.addEventListener("click", () => {
    cart = cart.filter((item) => item.id !== product.id);

    saveCart();
    renderCart();
});
    item.append(image, name, price, quantity, removeButton);
    cartItems.append(item);
});
const total = cart.reduce((sum, product) => {
    return sum + product.price * product.quantity;
}, 0);

cartTotal.textContent = total + " NOK";
}
if (cartItems && cartTotal) {
    renderCart();
}