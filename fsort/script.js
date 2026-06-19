const products = [
    {
        name: "Laptop",
        category: "Electronics",
        price: 55000,
        rating: 4.8
    },
    {
        name: "Smartphone",
        category: "Electronics",
        price: 25000,
        rating: 4.5
    },
    {
        name: "T-Shirt",
        category: "Fashion",
        price: 800,
        rating: 4.2
    },
    {
        name: "Jeans",
        category: "Fashion",
        price: 1500,
        rating: 4.4
    },
    {
        name: "JavaScript Book",
        category: "Books",
        price: 600,
        rating: 4.9
    },
    {
        name: "Python Book",
        category: "Books",
        price: 700,
        rating: 4.7
    }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Price:</strong> ₹${product.price}</p>
            <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
        `;

        productContainer.appendChild(card);
    });
}

function filterAndSortProducts() {

    let filteredProducts = [...products];

    const selectedCategory = categoryFilter.value;

    if(selectedCategory !== "all") {
        filteredProducts = filteredProducts.filter(
            product => product.category === selectedCategory
        );
    }

    const selectedSort = sortOption.value;

    if(selectedSort === "priceLow") {
        filteredProducts.sort((a,b) => a.price - b.price);
    }

    else if(selectedSort === "priceHigh") {
        filteredProducts.sort((a,b) => b.price - a.price);
    }

    else if(selectedSort === "rating") {
        filteredProducts.sort((a,b) => b.rating - a.rating);
    }

    displayProducts(filteredProducts);
}

categoryFilter.addEventListener("change", filterAndSortProducts);
sortOption.addEventListener("change", filterAndSortProducts);

displayProducts(products);