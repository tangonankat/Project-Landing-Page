// Enhanced script.js with full shopping cart functionality + existing features
// Lumere Store - Cart System - FIXED: Auto re-render after mutations

// Product Catalog (extend as needed)
const PRODUCTS = [
    {id: 'headphones-pro', name: 'Wireless Headphones Pro', price: 99, image: '/IMAGES/PRODUCT_IMAGES/wirelessheadphone.jpg'},
    {id: 'smart-watch', name: 'Smart Watch Elite', price: 199, image: '/IMAGES/PRODUCT_IMAGES/smartwatch.jpg'},
    {id: 'wireless-charger', name: 'Wireless Charger', price: 39, image: '/IMAGES/PRODUCT_IMAGES/charger.jpg'},
    {id: 'backpack', name: 'Premium Backpack', price: 79, image: '/IMAGES/PRODUCT_IMAGES/backpack.jpg'},
    {id: 'robot-vacuum', name: 'Robot Vacuum', price: 299, image: '/IMAGES/PRODUCT_IMAGES/vacuum.jpg'},
    {id: 'smart-light', name: 'Smart Light Bulb', price: 49, image: '/IMAGES/PRODUCT_IMAGES/lightbulb.jpg'},
    {id: 'coffee-maker', name: 'Smart Coffee Maker', price: 129, image: '/IMAGES/PRODUCT_IMAGES/coffee.jpg'},
    {id: 'laptop', name: 'Premium Laptop', price: 899, image: '/IMAGES/PRODUCT_IMAGES/laptop.jpg'},
    {id: 'tablet-pro', name: 'Pro Tablet 11"', price: 599, image: '/IMAGES/PRODUCT_IMAGES/protablet.jpg'},
    {id: 'bluetooth-speaker', name: 'Portable Speaker', price: 89, image: '/IMAGES/PRODUCT_IMAGES/portablespeaker.jpg'},
    {id: 'gaming-mouse', name: 'Wireless Gaming Mouse', price: 69, image: '/IMAGES/PRODUCT_IMAGES/gamingmouse.jpg'},
    {id: 'mechanical-keyboard', name: 'Mechanical Keyboard', price: 129, image: '/IMAGES/PRODUCT_IMAGES/keyboard.jpg'},
    {id: 'monitor-4k', name: '32" 4K Monitor', price: 399, image: '/IMAGES/PRODUCT_IMAGES/monitor.jpg'},
    {id: 'smart-thermostat', name: 'Smart Thermostat', price: 199, image: '/IMAGES/PRODUCT_IMAGES/thermostat.jpg'},
    {id: 'air-purifier', name: 'HEPA Air Purifier', price: 249, image: '/IMAGES/PRODUCT_IMAGES/airpurifier.jpg'},
    {id: 'security-camera', name: 'Home Security Camera', price: 149, image: '/IMAGES/PRODUCT_IMAGES/camera.jpg'},
    {id: 'smart-lock', name: 'Smart Door Lock', price: 179, image: '/IMAGES/PRODUCT_IMAGES/doorlock.jpg'},
    {id: 'drone-mini', name: 'Mini Drone Camera', price: 299, image: '/IMAGES/PRODUCT_IMAGES/dronecam.jpg'},
    {id: 'vr-headset', name: 'VR Headset', price: 349, image: '/IMAGES/PRODUCT_IMAGES/vrheadset.jpg'},
    {id: 'smart-scale', name: 'Smart Body Scale', price: 49, image: '/IMAGES/PRODUCT_IMAGES/smartbodyscale.jpg'},
    {id: 'electric-toothbrush', name: 'Sonic Toothbrush', price: 79, image: '/IMAGES/PRODUCT_IMAGES/sonictoothbrush.jpg'},
    {id: 'water-bottle', name: 'Smart Water Bottle', price: 39, image: '/IMAGES/PRODUCT_IMAGES/waterbottle.jpg'},
    {id: 'fitness-tracker', name: 'Fitness Tracker Band', price: 59, image: '/IMAGES/PRODUCT_IMAGES/fitnesstrackerband.jpg'},
    {id: 'portable-ssd', name: '1TB Portable SSD', price: 119, image: '/IMAGES/PRODUCT_IMAGES/portablessd.jpg'},
    {id: 'webcam-1080p', name: '1080p HD Webcam', price: 49, image: '/IMAGES/PRODUCT_IMAGES/1080hdwebcam.jpg'},
    {id: 'microphone-usb', name: 'USB Condenser Mic', price: 89, image: '/IMAGES/PRODUCT_IMAGES/condensermic.jpg'},
    {id: 'desk-lamp', name: 'LED Desk Lamp', price: 35, image: '/IMAGES/PRODUCT_IMAGES/ledlamp.jpg'},
    {id: 'blender-pro', name: 'Pro Smart Blender', price: 159, image: '/IMAGES/PRODUCT_IMAGES/blender.jpg'},
    {id: 'ereader', name: 'E-Ink Reader', price: 129, image: '/IMAGES/PRODUCT_IMAGES/e-linkreader.jpg'},
    {id: 'gaming-headset', name: '7.1 Gaming Headset', price: 89, image: '/IMAGES/PRODUCT_IMAGES/gamingheadset.jpg'},
    {id: 'smart-plug', name: 'Wi-Fi Smart Plug', price: 25, image: '/IMAGES/PRODUCT_IMAGES/wifiplug.jpg'},
    {id: 'noise-cancelling-earbuds', name: 'Noise-Cancelling Earbuds', price: 79, image: '/IMAGES/PRODUCT_IMAGES/earbuds.jpg'},
    {id: 'wireless-mouse-pro', name: 'Wireless Mouse Pro', price: 49, image: '/IMAGES/PRODUCT_IMAGES/wirelessmouse.jpg'},
];

// Cart operations
let cart = JSON.parse(localStorage.getItem('lumere-cart')) || [];

function saveCart() {
    localStorage.setItem('lumere-cart', JSON.stringify(cart));
}

function getCart() {
    return cart;
}

function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({...product, quantity: qty});
    }
    saveCart();
    updateCartCount();
    if (document.getElementById('cart-items')) renderCart(); // Auto refresh if on cart page
    return product;
}

function updateCartItem(productId, newQty) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, newQty);
        if (item.quantity === 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartCount();
        }
        if (document.getElementById('cart-items')) renderCart(); // **FIX**: Auto re-render
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    if (document.getElementById('cart-items')) renderCart(); // **FIX**: Auto re-render after remove
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function applyPromoCode() {
    const code = document.getElementById('promo-code')?.value.trim();
    if (!code) return;
    
    if (code.toUpperCase() === 'WELCOME10') {
        localStorage.setItem('lumere-discount', '0.9');
        document.getElementById('promo-code').value = '';
        renderCart();
    } else {
        localStorage.removeItem('lumere-discount');
        alert('Invalid code. Use WELCOME10 for 10% off!');
        renderCart();
    }
}

// UI Updates
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.fa-shopping-cart').forEach(icon => {
        const link = icon.closest('a');
        if (link) {
            link.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${count})`;
        }
    });
    // Update cart page count if present
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = count;
}

// Cart Page Rendering (for addToCart.html)
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const orderSummary = document.getElementById('order-summary');
    if (!cartItemsContainer || !orderSummary) return;
    
    // Promo discount persistence
    let discount = parseFloat(localStorage.getItem('lumere-discount')) || 1;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 1rem;"></i>Your cart is empty. <a href="../index.html#products">Continue shopping →</a></div>';
        orderSummary.innerHTML = '';
        updateCartCount();
        return;
    }
    
let itemsHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="price">$${item.price.toFixed(2)}</p>
                </div>
                <div>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateCartItem('${item.id}', parseInt(this.nextElementSibling.dataset.qty) - 1)">-</button>
                        <span class="qty-display" data-qty="${item.quantity}">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartItem('${item.id}', parseInt(this.previousElementSibling.dataset.qty) + 1)">+</button>
                    </div>
                    <div class="item-total">$${itemTotal.toFixed(2)}</div>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `;
    });
    
    const subtotal = getCartTotal();
    const discountedSubtotal = subtotal * discount;
    const tax = discountedSubtotal * 0.12;
    const grandTotal = discountedSubtotal + tax;
    
    cartItemsContainer.innerHTML = `
        <div class="cart-header">
            <h2><i class="fas fa-shopping-cart"></i> Your Items (${totalItems})</h2>
        </div>
        <div class="cart-items-content">${itemsHTML}</div>`;
    
    orderSummary.innerHTML = `
        <h3 style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-receipt"></i> Order Summary</h3>
        <div class="summary-row"><span>Subtotal:</span><span>$${subtotal.toFixed(2)}</span></div>
            <div class="summary-row muted"><span>Shipping:</span><span>FREE</span></div>
            ${discount < 1 ? `<div class="summary-row"><span>Discount:</span><span>-$${(subtotal * (1 - discount)).toFixed(2)}</span></div>` : ''}
            <div class="summary-row muted"><span>Tax (12%):</span><span>$${tax.toFixed(2)}</span></div>
            <div class="summary-divider"></div>
            <div class="summary-total">
                <span>Total:</span>
                <span>$${grandTotal.toFixed(2)}</span>
            </div>
        <div style="margin-top: 1.5rem;">
            <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                <input type="text" id="promo-code" placeholder="Promo code" style="flex: 1; padding: 0.8rem; border: 2px solid var(--text-muted); border-radius: 8px;">
                <button onclick="applyPromoCode()" class="promo-btn">Apply</button>
            </div>
        </div>
        <button class="checkout-btn" onclick="alert('Redirecting to secure checkout... (Demo)')">
            <i class="fas fa-credit-card"></i> Proceed to Checkout Securely
        </button>
        <a href="../index.html#products" class="continue-shopping">← Continue Shopping</a>
    `;
}

// Add to Cart Event Delegation (smart qty detection)
function initCartButtons() {
    document.removeEventListener('click', handleAddToCart);
    document.addEventListener('click', handleAddToCart);
}

function handleAddToCart(e) {
    if (e.target.closest('.add-to-cart')) {
        e.preventDefault();
        const btn = e.target.closest('.add-to-cart');
        const productId = btn.dataset.product || 'headphones-pro'; 
        
        // Smart qty detection (for product detail page)
        let qty = 1;
        const qtyInput = btn.closest('div')?.querySelector('input[type="number"]') || 
                        btn.parentElement?.querySelector('input[type="number"]');
        if (qtyInput) {
            qty = parseInt(qtyInput.value) || 1;
        }
        
        const product = addToCart(productId, qty);
        if (product) {
            alert(`${qty} x ${product.name} added to cart!`);
        }
    }
}

// Dynamic Product Rendering & Sorting
function renderProductsList(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    productsToRender.forEach(product => {
        html += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button class="add-to-cart" data-product="${product.id}">Add to Cart</button>
            </div>
        `;
    });
    container.innerHTML = html;
}

function sortProducts(criteria) {
    let sorted = [...PRODUCTS];
    if (criteria === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (criteria === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (criteria === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (criteria === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    renderProductsList(sorted, 'all-products-grid');
}

// Existing Features (preserved)
document.addEventListener('DOMContentLoaded', function() {
    // Page Transition: Exit Animation on Link Click
    const links = document.querySelectorAll('a[href]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            
            // Ignore if user is opening in a new tab (Ctrl/Cmd/Shift + click)
            if (e.ctrlKey || e.metaKey || e.shiftKey) return;
            
            // Ignore external links, javascript actions, or local anchor hashes
            if (!target || target.startsWith('#') || target.startsWith('javascript:') || this.target === '_blank') return;

            // Ignore if the link points to the exact same page we are already on (e.g. index.html#products)
            if (this.href.split('#')[0] === window.location.href.split('#')[0]) return;

            e.preventDefault();
            document.body.classList.remove('page-transition-enter');
            document.body.classList.add('page-transition-exit');
            
            setTimeout(() => {
                window.location.href = this.href;
            }, 120); // Matches the faster exit animation duration safely buffered
        });
    });

    updateCartCount();
    initCartButtons();
    
    // Existing testimonials animation
    const testimonials = document.querySelectorAll('.testimonial');
    testimonials.forEach((testimonial, index) => {
        testimonial.style.animationDelay = `${index * 0.2}s`;
        testimonial.classList.add('fade-in');
    });
    
    // Scroll animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('#products, .testimonials, #about, .footer').forEach(section => {
        section.classList.add('section-animate');
        scrollObserver.observe(section);
    });
    
    // Init Product Rendering & Sorting
    if (document.getElementById('featured-products-grid')) {
        // Render only the first 3 products for the homepage
        renderProductsList(PRODUCTS.slice(0, 3), 'featured-products-grid');
    }

    const sortSelect = document.getElementById('product-sort');
    if (document.getElementById('all-products-grid')) {
        renderProductsList(PRODUCTS, 'all-products-grid');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => sortProducts(e.target.value));
        }
    }

    // Theme toggle (preserved)
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    
    // Enable theme transitions after a brief delay to prevent color flashing on load
    setTimeout(() => {
        document.body.classList.add('theme-transition');
    }, 50);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light');
    });
    
    // Auto-render cart page if on cart page
    if (document.getElementById('cart-items')) {
        renderCart();
    }
});

// Handle back button navigation (BFCache) so the page isn't stuck invisible
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        document.body.classList.remove('page-transition-exit');
    }
});
