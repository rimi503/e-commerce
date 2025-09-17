document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    
    if (!userData) {
        // Redirect to login page if not logged in
        window.location.href = 'login.html';
        return;
    }
    
    // Parse user data
    const user = JSON.parse(userData);
    
    // Update profile information
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('info-name').textContent = user.name;
    document.getElementById('info-email').textContent = user.email;
    
    // Set a placeholder date (in a real app, this would come from the server)
    const currentDate = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('info-date').textContent = currentDate.toLocaleDateString('en-US', options);
    
    // Load and display user orders
    loadUserOrders();
    
    // Handle logout
    document.getElementById('logout-btn').addEventListener('click', function() {
        // Clear user data from localStorage
        localStorage.removeItem('user');
        
        // Send logout request to server
        fetch('http://localhost:3001/api/logout', {
            method: 'POST',
            credentials: 'include'
        })
        .then(response => response.json())
        .then(data => {
            console.log('Logout successful:', data);
            // Redirect to home page
            window.location.href = 'index.html';
        })
        .catch(error => {
            console.error('Logout error:', error);
            // Still redirect to home page even if the server request fails
            window.location.href = 'index.html';
        });
    });
    
    // Password change modal functionality
    const passwordModal = document.getElementById('password-modal');
    const changePasswordBtn = document.getElementById('change-password-btn');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelPasswordBtn = document.getElementById('cancel-password');
    const passwordForm = document.getElementById('password-form');
    const passwordError = document.getElementById('password-error');
    
    // Open modal
    changePasswordBtn.addEventListener('click', function() {
        passwordModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    });
    
    // Close modal functions
    function closeModal() {
        passwordModal.classList.add('hidden');
        document.body.style.overflow = ''; // Re-enable scrolling
        passwordForm.reset(); // Clear form
        passwordError.classList.add('hidden'); // Hide any error messages
    }
    
    closeModalBtn.addEventListener('click', closeModal);
    cancelPasswordBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    passwordModal.addEventListener('click', function(e) {
        if (e.target === passwordModal) {
            closeModal();
        }
    });
    
    // Handle password form submission
    passwordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Validate passwords
        if (newPassword !== confirmPassword) {
            passwordError.textContent = 'New passwords do not match';
            passwordError.classList.remove('hidden');
            return;
        }
        
        if (newPassword.length < 6) {
            passwordError.textContent = 'New password must be at least 6 characters';
            passwordError.classList.remove('hidden');
            return;
        }
        
        // Hide error message if validation passes
        passwordError.classList.add('hidden');
        
        // Send password update request
        fetch('http://localhost:3001/api/update-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // No need for Authorization header as the cookie will be sent automatically
            },
            credentials: 'include', // This is important for cookies
            body: JSON.stringify({
                currentPassword,
                newPassword
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                // Show error message
                passwordError.textContent = data.error;
                passwordError.classList.remove('hidden');
            } else {
                // Password updated successfully
                closeModal();
                
                // Show success message (you can implement a toast notification here)
                alert('Password updated successfully');
            }
        })
        .catch(error => {
            console.error('Password update error:', error);
            passwordError.textContent = 'An error occurred. Please try again.';
            passwordError.classList.remove('hidden');
        });
    });
});

// Function to load and display user orders
function loadUserOrders() {
    // Get the orders card content element
    const ordersCard = document.querySelector('.stat-card:first-child');
    const ordersContent = ordersCard.querySelector('p');
    const ordersLink = ordersCard.querySelector('a');
    
    // Try to get orders from localStorage (in a real app, this would come from the server)
    // We'll check if there's any orderSummary in localStorage
    const orderSummary = localStorage.getItem('orderSummary');
    
    // Also check if there are any past orders stored
    const pastOrders = JSON.parse(localStorage.getItem('pastOrders')) || [];
    
    // If there's a current order, add it to past orders
    if (orderSummary) {
        const currentOrder = JSON.parse(orderSummary);
        
        // Check if this order is already in pastOrders
        const orderExists = pastOrders.some(order => order.orderId === currentOrder.orderId);
        
        if (!orderExists) {
            pastOrders.push(currentOrder);
            localStorage.setItem('pastOrders', JSON.stringify(pastOrders));
        }
    }
    
    // Update the orders card based on whether there are orders
    if (pastOrders.length > 0) {
        // Update the text to show order count
        ordersContent.textContent = `You have ${pastOrders.length} order${pastOrders.length > 1 ? 's' : ''}`;
        
        // Update the link to view orders
        ordersLink.textContent = 'View Orders';
        ordersLink.href = '#';
        ordersLink.innerHTML = 'View Orders <i class="fas fa-arrow-right ml-2"></i>';
        
        // Add click event to show orders modal
        ordersLink.addEventListener('click', function(e) {
            e.preventDefault();
            showOrdersModal(pastOrders);
        });
    } else {
        // No orders, keep default text
        ordersContent.textContent = 'You haven\'t placed any orders yet';
        ordersLink.href = 'shop.html';
        ordersLink.innerHTML = 'Start Shopping <i class="fas fa-arrow-right ml-2"></i>';
    }
}

// Function to show orders modal
function showOrdersModal(orders) {
    // Create modal if it doesn't exist
    let ordersModal = document.getElementById('orders-modal');
    
    if (!ordersModal) {
        ordersModal = document.createElement('div');
        ordersModal.id = 'orders-modal';
        ordersModal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center';
        document.body.appendChild(ordersModal);
    }
    
    // Generate modal content
    ordersModal.innerHTML = `
        <div class="bg-white rounded-xl p-6 w-full max-w-3xl mx-4 max-h-[80vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-xl font-bold text-text">Your Orders</h3>
                <button id="close-orders-modal" class="text-gray-500 hover:text-accent">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="space-y-4" id="orders-list">
                ${orders.map(order => `
                    <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer order-item" data-order-id="${order.orderId}">
                        <div class="flex justify-between items-center">
                            <div>
                                <p class="font-medium">Order #${order.orderId}</p>
                                <p class="text-sm text-gray-500">${new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                            <div class="text-right">
                                <p class="font-medium text-accent">₹${order.total.toFixed(2)}</p>
                                <p class="text-xs text-gray-500">${order.items.length} item${order.items.length > 1 ? 's' : ''}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Show the modal
    ordersModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    
    // Add event listener to close button
    document.getElementById('close-orders-modal').addEventListener('click', function() {
        ordersModal.classList.add('hidden');
        document.body.style.overflow = ''; // Re-enable scrolling
    });
    
    // Add event listener to close when clicking outside
    ordersModal.addEventListener('click', function(e) {
        if (e.target === ordersModal) {
            ordersModal.classList.add('hidden');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
    
    // Add event listeners to order items
    const orderItems = document.querySelectorAll('.order-item');
    orderItems.forEach(item => {
        item.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            viewOrderDetails(orderId, orders);
        });
    });
}

// Function to view order details
function viewOrderDetails(orderId, orders) {
    // Find the selected order
    const order = orders.find(o => o.orderId === orderId);
    
    if (!order) return;
    
    // Store the selected order in localStorage for the confirmation page
    localStorage.setItem('orderSummary', JSON.stringify(order));
    
    // Navigate to the order confirmation page
    window.location.href = 'order-confirmation.html';
}