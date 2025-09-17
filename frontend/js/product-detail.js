// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
updateCartCount();
updateWishlistCount();

// Helper function to generate rating stars
function generateRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star text-yellow-400"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
        } else {
            starsHTML += '<i class="far fa-star text-yellow-400"></i>';
        }
    }
    
    return starsHTML;
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Function to update cart count display
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Function to add product to cart
function addToCart(product, quantity, size) {
    // Check if product is already in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === product.id && item.size === size
    );
    
    if (existingItemIndex !== -1) {
        // Update quantity if product already exists
        cart[existingItemIndex].quantity += quantity;
    } else {
        // Add new item to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
}

// Product Detail Page Functionality - KEEP ONLY THIS EVENT LISTENER
document.addEventListener('DOMContentLoaded', function() {
    // Get product ID from URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const productIdFromUrl = urlParams.get('id');
    const productId = productIdFromUrl ? parseInt(productIdFromUrl) : parseInt(localStorage.getItem('selectedProductId'));
    
    // Set hardcoded image URL based on product ID
    const productImage = document.getElementById('product-image');
    if (productImage) {
        // Use different images based on product ID or a default if ID is not available
        const imageUrls = [
            'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1005&q=80',
            'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=720&q=80',
            'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1473&q=80',
            'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=672&q=80',
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80',
            'https://images.unsplash.com/photo-1583744946564-b52d01e7f922?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
        ];
        
        // Use product ID to select an image, or default to the first image
        const imageIndex = productId ? (productId % imageUrls.length) : 0;
        productImage.src = imageUrls[imageIndex];
        productImage.alt = 'Fashion Product';
    }
    
    if (!productId) {
        console.error('No product ID found in URL or localStorage');
        return;
    }
    
    // Check if products is defined globally
    if (typeof window.products === 'undefined') {
        console.error('Products data not available. Make sure shop.js is loaded before product-detail.js');
        return;
    }
    
    // Find the selected product
    const product = window.products.find(p => p.id === productId);
    
    if (!product) {
        console.error(`Product with ID ${productId} not found`);
        return;
    }
    
    // Update breadcrumb
    document.getElementById('product-category').textContent = capitalizeFirstLetter(product.category);
    document.getElementById('product-name').textContent = product.name;
    
    // Update product details
    document.getElementById('detail-product-name').textContent = product.name;
    
    // We're using hardcoded image now, so we don't need this code
    // const productImage = document.getElementById('product-image');
    // if (productImage) {
    //     productImage.src = product.image;
    //     productImage.alt = product.name;
    //     
    //     // Add error handling for image
    //     productImage.onerror = function() {
    //         this.src = 'https://via.placeholder.com/600x800?text=Product+Image+Not+Available';
    //         console.error(`Failed to load image for product: ${product.name}`);
    //     };
    // }
    
    // Create badge HTML
    let badgeHTML = '';
    if (product.isNew) {
        badgeHTML = `<span class="bg-yellow-400 text-secondary text-xs px-2 py-1 rounded-sm">New</span>`;
    } else if (product.isSale) {
        badgeHTML = `<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-sm">Sale</span>`;
    } else if (product.isBestseller) {
        badgeHTML = `<span class="bg-green-500 text-white text-xs px-2 py-1 rounded-sm">Bestseller</span>`;
    }
    document.getElementById('product-badge').innerHTML = badgeHTML;
    
    // Update price
    let priceHTML = '';
    if (product.originalPrice) {
        priceHTML = `<span class="line-through text-gray-500 mr-2">₹${product.originalPrice}</span>₹${product.price}`;
    } else {
        priceHTML = `₹${product.price}`;
    }
    document.getElementById('product-price').innerHTML = priceHTML;
    
    // Update availability
    const availabilityHTML = product.available 
        ? '<span class="text-green-500"><i class="fas fa-check-circle mr-2"></i>In Stock</span>' 
        : '<span class="text-red-500"><i class="fas fa-times-circle mr-2"></i>Out of Stock</span>';
    document.getElementById('product-availability').innerHTML = availabilityHTML;
    
    // Update rating
    const ratingHTML = generateRatingStars(product.rating);
    document.getElementById('product-rating').innerHTML = ratingHTML;
    document.getElementById('product-reviews').textContent = `(${product.reviews} reviews)`;
    
    // Update reviews section
    document.getElementById('reviews-rating').innerHTML = ratingHTML;
    document.getElementById('reviews-count').textContent = `(${product.reviews} reviews)`;
    
    // Generate size options
    const sizeOptionsContainer = document.getElementById('size-options');
    product.sizes.forEach(size => {
        const sizeOption = document.createElement('div');
        sizeOption.className = 'size-option';
        sizeOption.innerHTML = `
            <input type="radio" name="size" id="size-${size.toLowerCase()}" value="${size}" ${size === 'M' ? 'checked' : ''}>
            <label for="size-${size.toLowerCase()}">${size}</label>
        `;
        sizeOptionsContainer.appendChild(sizeOption);
    });
    
    // Load related products (products in the same category)
    loadRelatedProducts(product, window.products);
    
    // Set up quantity buttons
    const quantityInput = document.getElementById('quantity');
    document.getElementById('decrease-quantity').addEventListener('click', function() {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    document.getElementById('increase-quantity').addEventListener('click', function() {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue < 10) {
            quantityInput.value = currentValue + 1;
        }
    });
    
    // Set up tab switching
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(btn => {
                btn.classList.remove('border-secondary', 'text-secondary');
                btn.classList.add('border-transparent', 'text-gray-500');
            });
            this.classList.remove('border-transparent', 'text-gray-500');
            this.classList.add('border-secondary', 'text-secondary');
            
            // Show active tab content
            tabContents.forEach(content => {
                content.classList.add('hidden');
            });
            document.getElementById(`${tabName}-tab`).classList.remove('hidden');
        });
    });
    
    // Add to Cart button
    document.getElementById('add-to-cart').addEventListener('click', function() {
        if (!product.inStock) { // Changed from product.available to product.inStock
            alert('Sorry, this product is out of stock.');
            return;
        }
        
        const quantity = parseInt(document.getElementById('quantity').value);
        const selectedSize = document.querySelector('input[name="size"]:checked').value;
        
        addToCart(product, quantity, selectedSize);
        
        // Show confirmation message
        alert(`${product.name} has been added to your cart.`);
    });
    
    // Buy Now button
    document.getElementById('buy-now').addEventListener('click', function() {
        if (!product.inStock) { // Changed from product.available to product.inStock
            alert('Sorry, this product is out of stock.');
            return;
        }
        
        const quantity = parseInt(document.getElementById('quantity').value);
        const selectedSize = document.querySelector('input[name="size"]:checked').value;
        
        addToCart(product, quantity, selectedSize);
        
        // Redirect to checkout page
        window.location.href = 'checkout.html';
    });
    
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// Helper function to generate rating stars
function generateRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star text-yellow-400"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
        } else {
            starsHTML += '<i class="far fa-star text-yellow-400"></i>';
        }
    }
    
    return starsHTML;
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Function to load related products
function loadRelatedProducts(product, allProducts) {
    // Get products in the same category (excluding the current product)
    const relatedProducts = allProducts.filter(p => 
        p.category === product.category && p.id !== product.id
    ).slice(0, 4); // Limit to 4 related products
    
    // Render the related products
    renderRelatedProducts(relatedProducts);
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Product Detail Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    // Check if products is defined globally
    if (typeof window.products === 'undefined') {
        console.error('Products data not available. Make sure shop.js is loaded before product-detail.js');
        
        // Set a placeholder image if products data is not available
        const productImage = document.getElementById('product-image');
        if (productImage) {
            productImage.src = 'https://via.placeholder.com/600x800?text=Product+Image';
            productImage.alt = 'Product Image';
        }
        return;
    }
    
    if (productId) {
        // Find product in products array (from shop.js)
        const product = window.products.find(p => p.id === parseInt(productId));
        
        if (product) {
            // Populate product details
            const productImage = document.getElementById('product-image');
            if (productImage) {
                productImage.src = product.image;
                productImage.alt = product.name;
                
                // Add error handling for image
                productImage.onerror = function() {
                    this.src = 'https://via.placeholder.com/600x800?text=Product+Image+Not+Available';
                    console.error(`Failed to load image for product: ${product.name}`);
                };
            }
            
            // Update breadcrumb
            document.getElementById('product-category').textContent = capitalizeFirstLetter(product.category);
            document.getElementById('product-name').textContent = product.name;
            
            // Update product details
            document.getElementById('detail-product-name').textContent = product.name;
            document.getElementById('product-image').src = product.image;
            document.getElementById('product-image').alt = product.name;
            
            // Create badge HTML
            let badgeHTML = '';
            if (product.isNew) {
                badgeHTML = `<span class="bg-yellow-400 text-secondary text-xs px-2 py-1 rounded-sm">New</span>`;
            } else if (product.isSale) {
                badgeHTML = `<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-sm">Sale</span>`;
            } else if (product.isBestseller) {
                badgeHTML = `<span class="bg-green-500 text-white text-xs px-2 py-1 rounded-sm">Bestseller</span>`;
            }
            document.getElementById('product-badge').innerHTML = badgeHTML;
            
            // Update price
            let priceHTML = '';
            if (product.originalPrice) {
                priceHTML = `<span class="line-through text-gray-500 mr-2">₹${product.originalPrice}</span>₹${product.price}`;
            } else {
                priceHTML = `₹${product.price}`;
            }
            document.getElementById('product-price').innerHTML = priceHTML;
            
            // Update availability
            const availabilityHTML = product.inStock 
                ? '<span class="text-green-500"><i class="fas fa-check-circle mr-2"></i>In Stock</span>' 
                : '<span class="text-red-500"><i class="fas fa-times-circle mr-2"></i>Out of Stock</span>';
            document.getElementById('product-availability').innerHTML = availabilityHTML;
            
            // Update rating
            const ratingHTML = generateRatingStars(product.rating);
            document.getElementById('product-rating').innerHTML = ratingHTML;
            document.getElementById('product-reviews').textContent = `(${product.reviews} reviews)`;
            
            // Update reviews section
            document.getElementById('reviews-rating').innerHTML = ratingHTML;
            document.getElementById('reviews-count').textContent = `(${product.reviews} reviews)`;
            
            // Generate size options
            const sizeOptionsEl = document.getElementById('size-options');
            const sizes = product.sizes || ['S', 'M', 'L', 'XL'];
            sizeOptionsEl.innerHTML = ''; // Clear existing options
            sizes.forEach(size => {
                const sizeOption = document.createElement('div');
                sizeOption.className = 'size-option';
                sizeOption.innerHTML = `
                    <input type="radio" name="size" id="size-${size}" value="${size}" ${size === 'M' ? 'checked' : ''}>
                    <label for="size-${size}">${size}</label>
                `;
                sizeOptionsEl.appendChild(sizeOption);
            });
            
            // Load related products
            loadRelatedProducts(product.category, product.id);
        } else {
            console.error(`Product with ID ${productId} not found`);
        }
    } else {
        console.error('No product ID found in URL');
    }
});

// Load related products
function loadRelatedProducts(category, currentProductId) {
    const relatedProductsContainer = document.getElementById('related-products');
    
    // Filter products by category and exclude current product
    const relatedProducts = products
        .filter(p => p.category === category && p.id !== currentProductId)
        .slice(0, 4); // Get up to 4 related products
    
    if (relatedProducts.length === 0) {
        // If no related products in same category, just get random products
        const randomProducts = products
            .filter(p => p.id !== currentProductId)
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
            
        renderRelatedProducts(randomProducts);
    } else {
        renderRelatedProducts(relatedProducts);
    }
}

// Render related products
function renderRelatedProducts(products) {
    const relatedProductsContainer = document.getElementById('related-products');
    relatedProductsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'group';
        
        // Create price HTML with discount if applicable
        let priceHTML = '';
        if (product.originalPrice && product.originalPrice > product.price) {
            priceHTML = `
                <span class="font-medium">$${product.price.toFixed(2)}</span>
                <span class="text-gray-500 line-through ml-2">₹${product.originalPrice.toFixed(2)}</span>
            `;
        } else {
            priceHTML = `<span class="font-medium">$${product.price.toFixed(2)}</span>`;
        }
        
        // Create badge HTML if product is new or on sale
        let badgeHTML = '';
        if (product.isNew) {
            badgeHTML = '<span class="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 text-xs">NEW</span>';
        } else if (product.onSale) {
            badgeHTML = '<span class="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs">SALE</span>';
        }
        
        productCard.innerHTML = `
            <div class="relative overflow-hidden mb-4">
                ${badgeHTML}
                <a href="product-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105">
                </a>
                <div class="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button class="w-full py-2 bg-secondary text-white hover:bg-opacity-90 transition-colors mb-2 add-to-cart-btn" data-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="w-full py-2 bg-white text-secondary border border-secondary hover:bg-gray-100 transition-colors quick-view-btn" data-id="${product.id}">
                        Quick View
                    </button>
                </div>
            </div>
            <a href="product-detail.html?id=${product.id}">
                <h3 class="font-medium mb-1">${product.name}</h3>
            </a>
            <div class="flex items-center mb-1">
                <div class="flex text-yellow-400">
                    ${generateStarRating(product.rating)}
                </div>
                <span class="text-gray-500 text-xs ml-2">(${product.reviews || 0})</span>
            </div>
            <div class="flex items-center">
                ${priceHTML}
            </div>
        `;
        
        relatedProductsContainer.appendChild(productCard);
    });
    
    // Add event listeners to the "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            if (product) {
                const cartItem = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    originalPrice: product.originalPrice,
                    image: product.image,
                    size: 'M', // Default size
                    quantity: 1  // Default quantity
                };
                
                addToCart(cartItem);
            }
        });
    });
    
    // Add event listeners to the "Quick View" buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-id'));
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    return starsHTML;
}

// Function to update wishlist count display
function updateWishlistCount() {
    const wishlistCount = wishlist.length;
    const wishlistCountElement = document.querySelector('.fa-heart + span');
    
    if (wishlistCountElement) {
        wishlistCountElement.textContent = wishlistCount;
        // Show count only if there are items
        if (wishlistCount > 0) {
            wishlistCountElement.classList.remove('hidden');
        } else {
            wishlistCountElement.classList.add('hidden');
        }
    }
}

// Function to check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.includes(productId);
}

// Function to add/remove product from wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index !== -1) {
        // Product already in wishlist, remove it
        wishlist.splice(index, 1);
        return false; // Return false to indicate item was removed
    } else {
        // Add new item to wishlist
        wishlist.push(productId);
        return true; // Return true to indicate item was added
    }
}

// Inside your DOMContentLoaded event listener, add this code after the Buy Now button event listener

// Add to Wishlist button
document.getElementById('add-to-wishlist').addEventListener('click', function() {
    const added = toggleWishlist(product.id);
    
    // Save wishlist to localStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Update wishlist count
    updateWishlistCount();
    
    // Show confirmation message
    if (added) {
        // Show notification
        showNotification(`${product.name} has been added to your wishlist.`);
        // Change button appearance to indicate item is in wishlist
        this.innerHTML = '<i class="fas fa-heart mr-2 text-red-500"></i> In Wishlist';
        this.classList.add('bg-gray-100');
    } else {
        // Show notification
        showNotification(`${product.name} has been removed from your wishlist.`);
        // Reset button appearance
        this.innerHTML = '<i class="far fa-heart mr-2 text-red-500"></i> Add to Wishlist';
        this.classList.remove('bg-gray-100');
    }
});

// Check if product is already in wishlist and update button appearance
const isProductInWishlist = isInWishlist(product.id);
const wishlistButton = document.getElementById('add-to-wishlist');
if (isProductInWishlist && wishlistButton) {
    wishlistButton.innerHTML = '<i class="fas fa-heart mr-2 text-red-500"></i> In Wishlist';
    wishlistButton.classList.add('bg-gray-100');
}

// Function to show notification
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