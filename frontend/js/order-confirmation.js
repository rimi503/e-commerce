document.addEventListener('DOMContentLoaded', function() {
    // Get order summary from localStorage
    const orderSummary = JSON.parse(localStorage.getItem('orderSummary'));
    
    if (!orderSummary) {
        // Redirect to shop if no order summary is found
        window.location.href = 'shop.html';
        return;
    }
    
    // Update order details
    document.getElementById('order-id').textContent = `#${orderSummary.orderId}`;
    document.getElementById('order-total').textContent = `₹${orderSummary.total.toFixed(2)}`;
    document.getElementById('payment-method').textContent = formatPaymentMethod(orderSummary.paymentMethod);
    
    // Format and display order date
    const orderDate = new Date(orderSummary.date);
    document.getElementById('order-date').textContent = orderDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Calculate and display expected delivery date (5-7 days from order date)
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + 5);
    const deliveryEndDate = new Date(orderDate);
    deliveryEndDate.setDate(deliveryEndDate.getDate() + 7);
    
    document.getElementById('delivery-date').textContent = `${deliveryDate.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric' 
    })} - ${deliveryEndDate.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric',
        year: 'numeric'
    })}`;
    
    // Display shipping address
    const shippingAddressElement = document.getElementById('shipping-address');
    if (shippingAddressElement) {
        // Check if we have a structured shipping address or just a string
        if (orderSummary.shippingAddress && typeof orderSummary.shippingAddress === 'object') {
            const address = orderSummary.shippingAddress;
            shippingAddressElement.innerHTML = `
                <p>${address.firstName} ${address.lastName}</p>
                <p>${address.address}</p>
                <p>${address.city}, ${address.state} ${address.postalCode}</p>
                <p>${address.phone}</p>
                <p>${address.email}</p>
            `;
        } else if (orderSummary.address) {
            // If we just have a string address
            shippingAddressElement.innerHTML = `<p>${orderSummary.address}</p>`;
        } else if (orderSummary.customerName) {
            // Fallback to basic info
            shippingAddressElement.innerHTML = `
                <p>${orderSummary.customerName}</p>
                <p>${orderSummary.email || ''}</p>
                <p>${orderSummary.phone || ''}</p>
            `;
        }
    }
    
    // Display order items
    const orderItemsElement = document.getElementById('order-items');
    if (orderItemsElement && orderSummary.items && orderSummary.items.length > 0) {
        orderItemsElement.innerHTML = '';
        
        orderSummary.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'flex items-center py-3 border-b border-gray-100 last:border-b-0';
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
            
            orderItemsElement.appendChild(itemElement);
        });
    } else if (orderItemsElement) {
        orderItemsElement.innerHTML = '<p class="text-gray-500">No items in this order.</p>';
    }
    
    // Update cart count (should be 0 after order)
    updateCartCount();
});

// Helper function to format payment method
function formatPaymentMethod(method) {
    if (!method) return 'Unknown';
    
    switch(method) {
        case 'credit-card':
            return 'Credit Card';
        case 'paypal':
            return 'PayPal';
        case 'cash-on-delivery':
            return 'Cash on Delivery';
        default:
            return method.charAt(0).toUpperCase() + method.slice(1).replace(/-/g, ' ');
    }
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