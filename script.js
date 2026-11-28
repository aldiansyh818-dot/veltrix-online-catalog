
// ==========================================
// VELTRIX TECHSTORE - PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        name: "ASUS Vivobook 14",
        category: "Laptop",
        price: 7500000,
        description: "Laptop modern untuk produktivitas dan kebutuhan harian.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 2,
        name: "Wireless Headphone",
        category: "Audio",
        price: 450000,
        description: "Headphone wireless dengan desain minimalis.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        category: "Gaming",
        price: 650000,
        description: "Keyboard mekanikal untuk pengalaman mengetik nyaman.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Aksesoris",
        price: 850000,
        description: "Jam pintar dengan desain modern dan praktis.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 5,
        name: "Gaming Mouse",
        category: "Gaming",
        price: 350000,
        description: "Mouse gaming dengan desain ergonomis.",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 550000,
        description: "Speaker portabel untuk menikmati musik.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 7,
        name: "Laptop Stand",
        category: "Aksesoris",
        price: 180000,
        description: "Stand laptop untuk posisi kerja yang lebih nyaman.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
    },
    {
        id: 8,
        name: "Gaming Controller",
        category: "Gaming",
        price: 420000,
        description: "Controller untuk pengalaman bermain lebih praktis.",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },
    {
        id: 9,
        name: "Premium Laptop",
        category: "Laptop",
        price: 9800000,
        description: "Laptop premium untuk kebutuhan multitasking.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
    }
];

// ==========================================
// ELEMENT SELECTORS
// ==========================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryList = document.getElementById("categoryList");
const emptyState = document.getElementById("emptyState");

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartDialog = document.getElementById("cartDialog");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const closeCart = document.getElementById("closeCart");
const clearCart = document.getElementById("clearCart");

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const detailDialog = document.getElementById("detailDialog");
const detailContent = document.getElementById("detailContent");
const closeDetail = document.getElementById("closeDetail");

// ==========================================
// APPLICATION STATE
// ==========================================

let selectedCategory = "Semua";
let cart = [];

// ==========================================
// FORMAT RUPIAH
// ==========================================

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// ==========================================
// RENDER PRODUCTS
// ==========================================

function renderProducts() {
    const keyword = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "Semua" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    productGrid.innerHTML = "";

    emptyState.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.style.cursor = "pointer";

card.addEventListener("click", () => {
    showProductDetail(product.id);
});

        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        image.onerror = () => {
            imageContainer.innerHTML =
                '<span class="image-placeholder">◇</span>';
        };

        imageContainer.appendChild(image);

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatRupiah(product.price);

        const addButton = document.createElement("button");
        addButton.className = "add-cart";
        addButton.textContent = "Tambah +";
       addButton.addEventListener("click", (event) => {
    event.stopPropagation();
    addToCart(product.id);
});

        bottom.append(price, addButton);
        info.append(category, name, description, bottom);
        card.append(imageContainer, info);

        productGrid.appendChild(card);
    });
}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

searchInput.addEventListener("input", renderProducts);

// ==========================================
// FILTER CATEGORY
// ==========================================

categoryList.addEventListener("click", event => {
    const button = event.target.closest(".category-btn");

    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderProducts();
});

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    cartButton.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.08)" },
            { transform: "scale(1)" }
        ],
        { duration: 250 }
    );
}

// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    renderCart();
}

// ==========================================
// RENDER CART
// ==========================================

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Keranjang masih kosong.";
        cartTotal.textContent = formatRupiah(0);
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            `${formatRupiah(item.price)} × ${item.quantity}`;

        details.append(name, price);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-item";
        removeButton.textContent = "Hapus";

        removeButton.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.append(details, removeButton);
        cartItems.appendChild(row);
    });

    cartTotal.textContent = formatRupiah(total);
}

// ==========================================
// REMOVE ITEM
// ==========================================

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

cartButton.addEventListener("click", () => {
    cartDialog.showModal();
});

closeCart.addEventListener("click", () => {
    cartDialog.close();
});

cartDialog.addEventListener("click", event => {
    if (event.target === cartDialog) {
        cartDialog.close();
    }
});

// ==========================================
// CLEAR CART
// ==========================================

clearCart.addEventListener("click", () => {
    cart = [];
    updateCart();
});

// ==========================================
// MOBILE NAVIGATION
// ==========================================

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// ==========================================
// INITIALIZE
// ==========================================

renderProducts();
updateCart();

console.log("VELTRIX TechStore berhasil dijalankan!");

function showProductDetail(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    detailContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}"
             onerror="this.style.display='none'">

        <div class="detail-info">
            <span class="product-category">${product.category}</span>

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <div class="detail-price">
                ${formatRupiah(product.price)}
            </div>

            <button class="add-cart" id="detailAddCart">
                Tambahkan ke Keranjang
            </button>
        </div>
    `;

    detailDialog.showModal();

    document.getElementById("detailAddCart").addEventListener("click", () => {
        addToCart(product.id);
        detailDialog.close();
    });
}

closeDetail.addEventListener("click", () => {
    detailDialog.close();
});
