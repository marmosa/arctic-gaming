const productGrid = document.getElementById("products-grid");
function renderProducts(productList) {
    productGrid.textContent = "";

    productList.forEach((product) => {
        const card = document.createElement("article");
        card.classList.add("product-card");
        const image = document.createElement("img");
        image.classList.add("product-card__image");
        image.src = product.image;
        image.alt = product.name;
        const name = document.createElement("h3");
        name.classList.add("product-card__name");
        name.textContent = product.name;
        const price = document.createElement("p");
        price.classList.add("product-card__price");
        price.textContent = product.price + " NOK";
        const button = document.createElement("button");
        button.classList.add("product-card__button");
        button.textContent = "Add to cart";
        button.type = "button";
        card.append(image, name, price, button);
        productGrid.append(card);
    });
};
renderProducts(products);