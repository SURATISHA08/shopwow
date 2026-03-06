const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "electronics",
        price: 199.99,
        originalPrice: 299.99,
        icon: "fa-headphones",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Ultra Boost Running Shoes",
        category: "fashion",
        price: 149.99,
        originalPrice: 199.99,
        icon: "fa-shoe-prints",
        badge: "New"
    },
    {
        id: 3,
        name: "Professional Camera 4K",
        category: "electronics",
        price: 899.99,
        originalPrice: 1199.99,
        icon: "fa-camera",
        badge: "Sale"
    },
    {
        id: 4,
        name: "Designer Watch Collection",
        category: "accessories",
        price: 299.99,
        originalPrice: 399.99,
        icon: "fa-clock",
        badge: "Limited"
    },
    {
        id: 5,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 349.99,
        originalPrice: 449.99,
        icon: "fa-watch",
        badge: "Popular"
    },
    {
        id: 6,
        name: "Leather Messenger Bag",
        category: "accessories",
        price: 129.99,
        originalPrice: 179.99,
        icon: "fa-briefcase",
        badge: null
    },
    {
        id: 7,
        name: "Gaming Console X",
        category: "electronics",
        price: 499.99,
        originalPrice: 599.99,
        icon: "fa-gamepad",
        badge: "Hot"
    },
    {
        id: 8,
        name: "Vintage Sunglasses",
        category: "fashion",
        price: 89.99,
        originalPrice: 129.99,
        icon: "fa-glasses",
        badge: null
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 79.99,
        originalPrice: 99.99,
        icon: "fa-volume-up",
        badge: "Sale"
    },
    {
        id: 10,
        name: "Premium Wallet",
        category: "accessories",
        price: 59.99,
        originalPrice: 79.99,
        icon: "fa-wallet",
        badge: null
    },
    {
        id: 11,
        name: "Fitness Tracker Band",
        category: "electronics",
        price: 99.99,
        originalPrice: 149.99,
        icon: "fa-heart-pulse",
        badge: "New"
    },
    {
        id: 12,
        name: "Designer Scarf",
        category: "fashion",
        price: 45.99,
        originalPrice: 65.99,
        icon: "fa-scarf",
        badge: null
    }
];

// Cart Data
let cart = [];
let isLoggedIn = false;
let userName = "";

// =============================================
// Page Navigation
// =============================================

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Highlight current page in nav
    const currentLink = document.querySelector(`.nav-links a[onclick="showPage('${pageId}')"]`);
    if (currentLink) {
        currentLink.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // If products page, render products
    if (pageId === 'products') {
        renderProducts('all');
    }
    
    // If billing page, update summary
    if (pageId === 'billing') {
        updateBillingSummary();
    }
}

// =============================================
// Mobile Menu
// =============================================

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

// =============================================
// Auth Modal (Login/Register)
// =============================================

function showAuthModal() {
    document.getElementById('authModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function hideAuthModal() {
    document.getElementById('authModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function switchAuth(type) {
    if (type === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    }
}

function handleLogin(event) {
    event.preventDefault();
    isLoggedIn = true;
    userName = "Valued Customer";
    hideAuthModal();
    showToast(`Welcome back! Happy shopping 🛒`);
    updateUserButton();
}

function handleRegister(event) {
    event.preventDefault();
    isLoggedIn = true;
    userName = "New Member";
    hideAuthModal();
    showToast(`Welcome to ShopWow! 🎉`);
    updateUserButton();
}

function updateUserButton() {
    const userBtn = document.querySelector('.user-btn');
    if (isLoggedIn) {
        userBtn.innerHTML = '<i class="fas fa-check"></i>';
        userBtn.style.background = 'var(--success)';
    }
}

// =============================================
// Cart Functions
// =============================================

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showToast(`${product.name} added to cart! 🛒`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    updateBillingSummary();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            updateBillingSummary();
        }
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Update cart items
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function goToCheckout() {
    toggleCart();
    if (cart.length === 0) {
        showToast('Your cart is empty! 🛒');
        return;
    }
    showPage('billing');
}

// =============================================
// Billing Functions
// =============================================

function updateBillingSummary() {
    const billingCartItems = document.getElementById('billingCartItems');
    
    if (cart.length === 0) {
        billingCartItems.innerHTML = '<p style="text-align: center; color: var(--text);">No items in cart</p>';
    } else {
        billingCartItems.innerHTML = cart.map(item => `
            <div class="summary-item" style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                <span style="color: var(--text);">${item.name} x${item.quantity}</span>
                <span style="color: var(--light);">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;
    
    document.getElementById('billingSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('billingTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('billingTotal').textContent = `$${total.toFixed(2)}`;
}

function processCheckout(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        showToast('Your cart is empty! 🛒');
        return;
    }
    
    // Simulate checkout processing
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Clear cart
        cart = [];
        updateCartUI();
        
        // Show success
        showToast('Order placed successfully! 🎉 Thank you for shopping!');
        
        // Go back to home
        showPage('home');
        
        // Reset form
        event.target.reset();
    }, 2000);
}

// =============================================
// Products Rendering
// =============================================

function renderProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter products
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    // Render products
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// =============================================
// Filter Products
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Add filter button event listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            renderProducts(category);
        });
    });
});

// =============================================
// Toast Notification
// =============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// =============================================
// Close All Modals
// =============================================

function closeAll() {
    hideAuthModal();
    
    // Only close cart if it's open to avoid overlay toggle issue
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar.classList.contains('active')) {
        cartSidebar.classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    }
}

// =============================================
// Navbar Scroll Effect
// =============================================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// =============================================
// Initialize
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial cart update
    updateCartUI();
    
    // Add entrance animations
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Set body opacity for smooth load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';
