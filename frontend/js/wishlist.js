// Wishlist functionality

// Get wishlist from localStorage or initialize empty array
function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

// Save wishlist to localStorage
function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Add product to wishlist
function addToWishlist(productId) {
    const wishlist = getWishlist();
    
    // Check if product is already in wishlist
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        saveWishlist(wishlist);
    }
    
    // Update wishlist UI
    updateWishlistUI();
    
    // Show notification
    showNotification('Product added to wishlist!');
}

// Remove product from wishlist
function removeFromWishlist(productId) {
    const wishlist = getWishlist();
    
    // Remove product from wishlist
    const index = wishlist.indexOf(productId);
    if (index !== -1) {
        wishlist.splice(index, 1);
        saveWishlist(wishlist);
    }
    
    // Update wishlist UI
    updateWishlistUI();
    
    // Show notification
    showNotification('Product removed from wishlist!');
}

// Check if product is in wishlist
function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.includes(productId);
}

// Update wishlist count in header
function updateWishlistCount() {
    const wishlist = getWishlist();
    const wishlistCount = document.getElementById('wishlist-count');
    
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
        
        // Show/hide count based on items
        if (wishlist.length > 0) {
            wishlistCount.classList.remove('hidden');
        } else {
            wishlistCount.classList.add('hidden');
        }
    }
}

// Update wishlist UI (buttons, etc.)
function updateWishlistUI() {
    // Update wishlist count
    updateWishlistCount();
    
    // Update wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        const productId = button.getAttribute('data-product-id');
        
        if (isInWishlist(productId)) {
            button.classList.add('active');
            button.querySelector('i').classList.remove('far');
            button.querySelector('i').classList.add('fas');
        } else {
            button.classList.remove('active');
            button.querySelector('i').classList.remove('fas');
            button.querySelector('i').classList.add('far');
        }
    });
}

// Show notification
function showNotification(message) {
    // Check if notification container exists
    let notificationContainer = document.getElementById('notification-container');
    
    // Create notification container if it doesn't exist
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'notification-container';
        notificationContainer.className = 'fixed bottom-4 right-4 z-50';
        document.body.appendChild(notificationContainer);
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'bg-secondary text-white px-4 py-2 rounded shadow-lg mb-2 transform transition-transform duration-300 translate-y-0';
    notification.textContent = message;
    
    // Add notification to container
    notificationContainer.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-y-full', 'opacity-0');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize wishlist functionality
function initWishlist() {
    // Update wishlist count on page load
    updateWishlistCount();
    
    // Add event listeners to wishlist buttons
    document.addEventListener('click', function(event) {
        if (event.target.closest('.wishlist-btn')) {
            const button = event.target.closest('.wishlist-btn');
            const productId = button.getAttribute('data-product-id');
            
            if (isInWishlist(productId)) {
                removeFromWishlist(productId);
            } else {
                addToWishlist(productId);
            }
        }
    });
}

// Initialize wishlist on page load
document.addEventListener('DOMContentLoaded', initWishlist);

// Export functions for use in other files
window.wishlistFunctions = {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlist,
    updateWishlistUI
};