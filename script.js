// Product Data
const products = [
    {
        id: 1,
        name: "Mukenah Silk Premium - Dusty Pink",
        price: 250000,
        image: "images/product-pink.png",
        description: "Bahan sutra premium yang jatuh dan dingin."
    },
    {
        id: 2,
        name: "Mukenah Katun Jepang - Floral",
        price: 185000,
        image: "images/product-floral.png",
        description: "Motif bunga cantik dengan bahan katun jepang asli."
    },
    {
        id: 3,
        name: "Mukenah Lace Exclusive - White",
        price: 350000,
        image: "images/hero.png", // Reusing hero image for this example
        description: "Elegan dengan renda premium untuk momen spesial."
    },
    {
        id: 4,
        name: "Mukenah Travel Mini - Sage",
        price: 150000,
        image: "https://via.placeholder.com/400x400/9CAFA0/ffffff?text=Travel+Series",
        description: "Praktis dibawa kemana saja, bahan parasut premium."
    }
];

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productList = document.getElementById('product-list');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.querySelector('.close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Render Products
function renderProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">Rp ${formatNumber(product.price)}</p>
                <button class="btn btn-outline" onclick="addToCart(${product.id})">Tambah Keranjang</button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
window.addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    openCart();
};

// Remove from Cart
window.removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
};

// Update Quantity
window.updateQuantity = (id, change) => {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
};

// Set Quantity Manual
window.setQuantity = (id, value) => {
    const newValue = parseInt(value);
    if (newValue > 0) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = newValue;
            saveCart();
            updateCartUI();
        }
    } else {
        // If 0 or invalid, remove item or reset
        // For now, let's remove if 0, or reset to 1 if invalid
        if (newValue === 0) {
            removeFromCart(id);
        } else {
            updateCartUI(); // Resets input to current valid quantity
        }
    }
};

// Update Cart UI
function updateCartUI() {
    // Update Count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalCount;

    // Update Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Keranjang Anda masih kosong.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p class="item-price">Rp ${formatNumber(item.price)}</p>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" onchange="setQuantity(${item.id}, this.value)">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div style="margin-left: auto; display: flex; align-items: center;">
                    <i class="fas fa-trash-alt" style="cursor: pointer; color: #999;" onclick="removeFromCart(${item.id})"></i>
                </div>
            </div>
        `).join('');
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `Rp ${formatNumber(total)}`;
}

// Save to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Format Number
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Modal Logic
function openCart() {
    cartModal.style.display = 'flex';
}

function closeCartModal() {
    cartModal.style.display = 'none';
}

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

closeCart.addEventListener('click', closeCartModal);

window.onclick = (event) => {
    if (event.target == cartModal) {
        closeCartModal();
    }
};

// Checkout Logic (WhatsApp)
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert('Keranjang kosong!');

    const phoneNumber = "6289506350705"; // Example number
    let message = "Halo Sakinah Mukenah, saya ingin memesan:\n\n";

    cart.forEach(item => {
        message += `- ${item.name} (${item.quantity}x) = Rp ${formatNumber(item.price * item.quantity)}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: Rp ${formatNumber(total)}\n\nMohon info ongkirnya. Terima kasih.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
});
