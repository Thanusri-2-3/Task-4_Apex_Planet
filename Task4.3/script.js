const products = [
    { id: 1, name: "Smartphone", category: "electronics", price: 50000, rating: 4.5, img: "images/smartphone.jpg" },
    { id: 2, name: "Laptop", category: "electronics", price: 120000, rating: 4.7, img: "images/laptop.jpg" },
    { id: 3, name: "Jeans", category: "fashion", price: 2500, rating: 4.1, img: "images/jeans.jpg" },
    { id: 4, name: "T-shirt", category: "fashion", price: 1000, rating: 3.9, img: "images/t-shirt.jpg" },
    { id: 5, name: "Novel Book", category: "books", price: 500, rating: 4.8, img: "images/novel.jpg" },
    { id: 6, name: "Science Book", category: "books", price: 700, rating: 4.6, img: "images/science.jpg" },
    { id: 7, name: "Headphones", category: "electronics", price: 3500, rating: 4.3, img: "images/headphones.jpg" },
    { id: 8, name: "Sneakers", category: "fashion", price: 3000, rating: 4.2, img: "images/sneakers.jpg" },
    { id: 9, name: "Backpack", category: "fashion", price: 1500, rating: 4.0, img: "images/backpack.jpg" },
    { id: 10, name: "Cookbook", category: "books", price: 1200, rating: 4.5, img: "images/cookbook.jpg" }
];


const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortBy = document.getElementById("sortBy");

function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

function displayProducts(list) {
    productContainer.innerHTML = "";
    list.forEach(p => {
        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: ${formatINR(p.price)}</p>
                <p>Rating: ${p.rating} ⭐</p>
            </div>
        `;
    });
}

function filterAndSort() {
    let filtered = [...products];

    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    let maxPrice = priceFilter.value.replace(/[^0-9]/g, "");
    if (maxPrice) {
        filtered = filtered.filter(p => p.price <= parseInt(maxPrice));
    }

    if (sortBy.value === "asc") {
        filtered.sort((a, b) => a.rating - b.rating);
    } else if (sortBy.value === "desc") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(filtered);
}

priceFilter.addEventListener("input", e => {
    let value = e.target.value.replace(/[^0-9]/g, "");
    e.target.value = value ? formatINR(value) : "";
    filterAndSort();
});

categoryFilter.addEventListener("change", filterAndSort);
sortBy.addEventListener("change", filterAndSort);

displayProducts(products);
