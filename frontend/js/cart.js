// Utility to get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Utility to save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add product to cart
// Make sure this function is in the global scope
window.addToCart = function(product) {
    let cart = getCart();
    const existing = cart.find(item => 
        item.id === product.id && 
        (product.size ? item.size === product.size : true)
    );
    
    if (existing) {
        existing.quantity += product.quantity || 1;
    } else {
        cart.push({...product, quantity: product.quantity || 1});
    }
    
    saveCart(cart);
    updateCartCount();
}

// Render cart items on cart.html
    // Render cart items on cart.html
    function renderCartItems() {
        const cart = getCart();
        const cartItemsContainer = document.getElementById('cart-items');
        if (!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
            return;
        }

        let subtotal = 0;
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            cartItemsContainer.innerHTML += `
            <div class="cart-item bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded">
                <div class="flex-1">
                    <h3 class="font-medium text-lg">${item.name}</h3>
                    <p class="text-gray-500">${item.description || ''}</p>
                    <div class="flex items-center gap-4 mt-2">
                        <div class="flex items-center gap-2">
                            <span class="text-accent font-semibold">₹${item.price.toFixed(2)}</span>
                            <span class="text-gray-400 text-sm">x${item.quantity}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="quantity-btn rounded-l">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" value="${item.quantity}" min="1" class="quantity-input border-y px-2 py-1" 
                                   onchange="updateQuantity(${item.id}, this.value)">
                            <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="quantity-btn rounded-r">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
            `;
        });

        // Update order summary
        document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
        const tax = subtotal * 0.1; // 10% tax
        document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
        const shipping = subtotal >= 100 ? 0 : 10; // Free shipping over ₹100
        document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`;
        const total = subtotal + tax + shipping;
        document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
    }

// Update item quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        saveCart(cart);
        renderCartItems();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    renderCartItems();
    updateCartCount();
}

// Update cart count badge
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

// Add this function to handle checkout
function handleCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before checking out.');
        return;
    }
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}

// On cart.html, render items on page load
if (window.location.pathname.endsWith('cart.html')) {
    renderCartItems();
    updateCartCount();
    
    // Add event listener to checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
} else {
    // Update cart count on all other pages too
    updateCartCount();
}