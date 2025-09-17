// Add this to your existing checkout.js file

document.addEventListener('DOMContentLoaded', function() {
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Update cart count
    updateCartCount();
    
    // Render cart items
    renderCartItems(cart);
    
    // Calculate and display order summary
    updateOrderSummary(cart);
    
    // Set up place order button
    document.getElementById('place-order-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty. Please add items to your cart before placing an order.');
            return;
        }
        
        // Validate shipping form
        const shippingForm = document.getElementById('shipping-form');
        if (!shippingForm.checkValidity()) {
            shippingForm.reportValidity();
            return;
        }
        
        // Check if billing address is different
        const billingSameCheckbox = document.getElementById('billing-same');
        let billingForm = null;
        
        if (!billingSameCheckbox.checked) {
            billingForm = document.getElementById('billing-form');
            if (!billingForm.checkValidity()) {
                billingForm.reportValidity();
                return;
            }
        }
        
        // Get selected payment method
        const paymentMethod = document.querySelector('input[name="payment-method"]:checked')?.id || 'credit-card';
        
        // Calculate order totals
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 10) : 0; // Free shipping over ₹100
        const tax = subtotal * 0.1; // 10% tax
        const total = subtotal + shipping + tax;
        
        // Collect order information
        const orderData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            postalCode: document.getElementById('postal-code').value,
            isBillingSame: billingSameCheckbox.checked,
            billingFirstName: billingSameCheckbox.checked ? '' : document.getElementById('billing-first-name').value,
            billingLastName: billingSameCheckbox.checked ? '' : document.getElementById('billing-last-name').value,
            billingAddress: billingSameCheckbox.checked ? '' : document.getElementById('billing-address').value,
            billingCity: billingSameCheckbox.checked ? '' : document.getElementById('billing-city').value,
            billingState: billingSameCheckbox.checked ? '' : document.getElementById('billing-state').value,
            billingPostalCode: billingSameCheckbox.checked ? '' : document.getElementById('billing-postal-code').value,
            paymentMethod: paymentMethod,
            subtotal: subtotal,
            shipping: shipping,
            tax: tax,
            total: total,
            orderItems: cart
        };
        
        // Show loading state
        const placeOrderBtn = document.getElementById('place-order-btn');
        const originalBtnText = placeOrderBtn.innerHTML;
        placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
        placeOrderBtn.disabled = true;
        
        // Send data to backend
        fetch('http://localhost:3001/api/process-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(orderData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                throw new Error(data.error);
            }
            
            // Store order details in localStorage for the confirmation page
            const orderSummary = {
                orderId: data.orderId,
                customerName: `${orderData.firstName} ${orderData.lastName}`,
                email: orderData.email,
                phone: orderData.phone,
                address: `${orderData.address}, ${orderData.city}, ${orderData.state} ${orderData.postalCode}`,
                paymentMethod: orderData.paymentMethod,
                items: cart,
                total: total,
                date: new Date().toISOString()
            };
            
            localStorage.setItem('orderSummary', JSON.stringify(orderSummary));
            
            // Clear cart after successful order
            localStorage.setItem('cart', JSON.stringify([]));
            
            // Redirect to confirmation page
            window.location.href = 'order-confirmation.html';
        })
        .catch(error => {
            console.error('Error placing order:', error);
            alert('There was an error processing your order. Please try again.');
            
            // Reset button state
            placeOrderBtn.innerHTML = originalBtnText;
            placeOrderBtn.disabled = false;
        });
    });
    
    // Handle billing address checkbox
    const billingSameCheckbox = document.getElementById('billing-same');
    const billingAddressContainer = document.getElementById('billing-address-container');
    
    if (billingSameCheckbox && billingAddressContainer) {
        billingSameCheckbox.addEventListener('change', function() {
            if (this.checked) {
                billingAddressContainer.classList.add('hidden');
            } else {
                billingAddressContainer.classList.remove('hidden');
            }
        });
    }
    
    // Handle payment method selection
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        const radio = option.querySelector('input[type="radio"]');
        option.addEventListener('click', function() {
            // Unselect all options
            paymentOptions.forEach(opt => {
                opt.classList.remove('selected');
            });
            // Select clicked option
            option.classList.add('selected');
            radio.checked = true;
        });
    });
});

// Function to render cart items in the order summary
function renderCartItems(cart) {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-gray-500 py-4">Your cart is empty.</p>';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'py-3 flex items-center';
        itemElement.innerHTML = `
            <div class="w-16 h-16 flex-shrink-0 overflow-hidden rounded-md">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <div class="ml-4 flex-1">
                <h3 class="text-sm font-medium">${item.name}</h3>
                <div class="flex justify-between mt-1">
                    <p class="text-xs text-gray-500">Qty: ${item.quantity}</p>
                    <p class="text-sm font-medium">₹${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            </div>
        `;
        
        cartItemsContainer.appendChild(itemElement);
    });
}

// Function to update order summary
function updateOrderSummary(cart) {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 10) : 0; // Free shipping over ₹100
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

// Function to update cart count display
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}