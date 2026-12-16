const productGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("product-search");
const categoryFilter = document.getElementById("product-category");
const sortSelect = document.getElementById("product-sort");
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
        button.addEventListener("click", () => {
    addToCart(product);
});
        card.append(image, name, price, button);
        productGrid.append(card);
    });
};
function updateProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortSelect.value;

    let filteredProducts = [...products];
    filteredProducts = filteredProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm)
);
if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter((product) =>
        product.category === selectedCategory
    );
}
if (selectedSort === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
} else if (selectedSort === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
} else if (selectedSort === "name-asc") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
}
renderProducts(filteredProducts);
};
searchInput.addEventListener("input", updateProducts);
categoryFilter.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);

updateProducts();