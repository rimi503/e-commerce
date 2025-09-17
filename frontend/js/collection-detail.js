// Product data (sample data - you can replace with your actual product data)
const products = [
    // Winter collection products
    {
        id: 1,
        name: "Winter Wool Coat",
        price: 2999.99,
        originalPrice: 3499.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3",
        sizes: ["S", "M", "L", "XL"],
        gender: "men",
        category: "winter",
        isNew: true,
        onSale: true,
        description: "A premium wool coat to keep you warm during the winter months."
    },
    {
        id: 2,
        name: "Thermal Sweater",
        price: 1499.99,
        originalPrice: null,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531",
        sizes: ["S", "M", "L"],
        gender: "men",
        category: "winter",
        isNew: false,
        onSale: false,
        description: "Cozy thermal sweater perfect for layering in cold weather."
    },
    {
        id: 3,
        name: "Winter Boots",
        price: 2499.99,
        originalPrice: 2999.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542840843-3349799cded6",
        sizes: ["7", "8", "9", "10", "11"],
        gender: "men",
        category: "winter",
        isNew: false,
        onSale: true,
        description: "Waterproof winter boots with thermal lining for extreme cold."
    },
    
    // Summer collection products
    {
        id: 4,
        name: "Summer Floral Dress",
        price: 1299.99,
        originalPrice: null,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1",
        sizes: ["XS", "S", "M", "L"],
        gender: "women",
        category: "summer",
        isNew: true,
        onSale: false,
        description: "Light and breezy floral dress perfect for summer days."
    },
    {
        id: 5,
        name: "Linen Shorts",
        price: 899.99,
        originalPrice: 1199.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa",
        sizes: ["S", "M", "L", "XL"],
        gender: "women",
        category: "summer",
        isNew: false,
        onSale: true,
        description: "Comfortable linen shorts for hot summer days."
    },
    {
        id: 6,
        name: "Summer Sandals",
        price: 799.99,
        originalPrice: null,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33",
        sizes: ["5", "6", "7", "8", "9"],
        gender: "women",
        category: "summer",
        isNew: false,
        onSale: false,
        description: "Stylish and comfortable sandals for summer outings."
    },
    
    // Casual collection products
    {
        id: 7,
        name: "Casual Denim Jacket",
        price: 1899.99,
        originalPrice: 2299.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531",
        sizes: ["S", "M", "L", "XL", "XXL"],
        gender: "men",
        category: "casual",
        isNew: true,
        onSale: true,
        description: "Classic denim jacket that goes with everything in your wardrobe."
    },
    {
        id: 8,
        name: "Casual T-Shirt",
        price: 599.99,
        originalPrice: null,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        sizes: ["S", "M", "L", "XL"],
        gender: "men",
        category: "casual",
        isNew: false,
        onSale: false,
        description: "Comfortable cotton t-shirt for everyday wear."
    },
    
    // Formal collection products
    {
        id: 9,
        name: "Formal Suit",
        price: 5999.99,
        originalPrice: null,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc",
        sizes: ["38", "40", "42", "44"],
        gender: "men",
        category: "formal",
        isNew: true,
        onSale: false,
        description: "Premium formal suit for special occasions and business meetings."
    },
    {
        id: 10,
        name: "Formal Shirt",
        price: 1299.99,
        originalPrice: 1599.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
        sizes: ["S", "M", "L", "XL"],
        gender: "men",
        category: "formal",
        isNew: false,
        onSale: true,
        description: "Crisp formal shirt made from premium cotton."
    },
    
    // GenZ collection products
    {
        id: 11,
        name: "Oversized Hoodie",
        price: 1499.99,
        originalPrice: null,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
        sizes: ["S", "M", "L", "XL"],
        gender: "women",
        category: "genz",
        isNew: true,
        onSale: false,
        description: "Trendy oversized hoodie popular among Gen Z."
    },
    {
        id: 12,
        name: "Ripped Jeans",
        price: 1299.99,
        originalPrice: 1599.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
        sizes: ["26", "28", "30", "32", "34"],
        gender: "women",
        category: "genz",
        isNew: false,
        onSale: true,
        description: "Stylish ripped jeans for a casual, edgy look."
    }
];

// Collection data organized by category
const collectionsByCategory = {
    winter: {
        id: 'winter-essentials',
        title: 'Winter Essentials Collection',
        description: 'Sophisticated, warm pieces for the modern gentleman.',
        image: 'https://i.pinimg.com/736x/92/aa/c0/92aac0395050dd2994d32416d2735213.jpg',
        gender: 'men',
        category: 'winter',
        itemCount: 16
    },
    summer: {
        id: 'summer-vibes',
        title: 'Summer Vibes Collection',
        description: 'Light, breathable pieces for warm days.',
        image: 'https://i.pinimg.com/474x/bb/05/61/bb056144e2402e8925d59f48773e0c2e.jpg',
        gender: 'women',
        category: 'summer',
        itemCount: 12
    },
    casual: {
        id: 'casual-comfort',
        title: 'Casual Comfort Collection',
        description: 'Relaxed, everyday styles for maximum comfort.',
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8',
        gender: 'men',
        category: 'casual',
        itemCount: 14
    },
    formal: {
        id: 'formal-elegance',
        title: 'Formal Elegance Collection',
        description: 'Sophisticated attire for special occasions.',
        image: 'https://i.pinimg.com/474x/95/b6/0a/95b60ae1d8429e6a0669c3293448d9bc.jpg',
        gender: 'men',
        category: 'formal',
        itemCount: 8
    },
    genz: {
        id: 'genz-trends',
        title: 'Gen Z Trends Collection',
        description: 'Bold, expressive styles for the new generation.',
        image: 'https://i.pinimg.com/474x/73/e9/7e/73e97ef255d49ff53bfa3743800934af.jpg',
        gender: 'women',
        category: 'genz',
        itemCount: 10
    }
};

// Variables to store current collection and products
let currentCollection = null;
let allProducts = [];
let filteredProducts = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const productsCountElement = document.getElementById('products-count');
const collectionTitleElement = document.getElementById('collection-title');
const collectionDescriptionElement = document.getElementById('collection-description');
const collectionBannerImg = document.getElementById('collection-banner-img');

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Get collection ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const collectionId = urlParams.get('id');
    
    if (collectionId) {
        // Find the collection by ID
        for (const category in collectionsByCategory) {
            if (collectionsByCategory[category].id === collectionId) {
                currentCollection = collectionsByCategory[category];
                break;
            }
        }
        // Load collection details and products
        if (currentCollection) {
            loadCollectionDetails();
            loadCollectionProducts();
        } else {
            // Handle collection not found
            showErrorMessage('Collection not found');
        }
    } else {
        // Handle no collection ID provided
        showErrorMessage('No collection specified');
    }
    // Initialize mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    // Add close modal functionality
    const closeModalBtn = document.getElementById('close-modal');
    const quickViewModal = document.getElementById('quick-view-modal');
    if (closeModalBtn && quickViewModal) {
        closeModalBtn.addEventListener('click', () => {
            quickViewModal.classList.add('hidden');
        });
        // Close modal when clicking outside
        quickViewModal.addEventListener('click', (e) => {
            if (e.target === quickViewModal) {
                quickViewModal.classList.add('hidden');
            }
        });
    }
    
    // Add quantity controls functionality
    const decreaseBtn = document.getElementById('decrease-quantity');
    const increaseBtn = document.getElementById('increase-quantity');
    const quantityInput = document.getElementById('product-quantity');
    
    if (decreaseBtn && increaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            const currentValue = parseInt(quantityInput.value);
            quantityInput.value = currentValue + 1;
        });
        
        // Ensure only valid numbers are entered
        quantityInput.addEventListener('change', () => {
            if (quantityInput.value < 1) {
                quantityInput.value = 1;
            }
        });
    }
});

// Function to load collection details
function loadCollectionDetails() {
    if (!currentCollection) return;
    
    // Update page title
    document.title = `${currentCollection.title} | RIMI`;
    
    // Update collection banner
    collectionTitleElement.textContent = currentCollection.title;
    collectionDescriptionElement.textContent = currentCollection.description;
    collectionBannerImg.src = currentCollection.image;
    collectionBannerImg.alt = currentCollection.title;
}

// Function to load products for the current collection
function loadCollectionProducts() {
    if (!currentCollection) return;
    
    // Filter products by gender and category
    allProducts = products.filter(product => {
        return product.gender === currentCollection.gender && 
               product.category === currentCollection.category;
    });
    
    // Set initial filtered products to all products
    filteredProducts = [...allProducts];
    
    // Render products
    renderProducts();
}

// Function to render products
function renderProducts() {
    if (!productsGrid) return;
    
    // Clear products container
    productsGrid.innerHTML = '';
    
    // Update product count
    if (productsCountElement) {
        productsCountElement.textContent = `Showing ${filteredProducts.length} products`;
    }
    
    // Render each product
    filteredProducts.forEach(product => {
        const productCard = `
            <div class="product-card bg-white rounded-lg shadow-sm overflow-hidden">
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" class="product-image w-full h-64 object-cover">
                    <button class="quick-view-btn shadow-md" data-product-id="${product.id}">
                        Quick View
                    </button>
                    ${product.isNew ? '<span class="absolute top-4 left-4 bg-secondary text-white text-xs px-2 py-1 rounded">NEW</span>' : ''}
                    ${product.onSale ? '<span class="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded">SALE</span>' : ''}
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-medium text-dark">${product.name}</h3>
                    <div class="flex justify-between items-center mt-2">
                        <div>
                            ${product.originalPrice ? `<span class="line-through text-gray-500 mr-2">₹${product.originalPrice.toFixed(2)}</span>` : ''}
                            <span class="text-secondary font-medium">₹${product.price.toFixed(2)}</span>
                        </div>
                        <div class="flex text-yellow-400">
                            ${generateRatingStars(product.rating)}
                        </div>
                    </div>
                    <div class="mt-4 flex justify-between items-center">
                        <div class="flex space-x-1">
                            ${product.sizes.map(size => `<span class="text-xs border border-gray-300 px-2 py-1 rounded">${size}</span>`).join('')}
                        </div>
                        <button class="add-to-cart-btn bg-secondary text-white p-2 rounded-full hover:bg-secondary/90 transition-colors" data-product-id="${product.id}">
                            <i class="fas fa-shopping-bag"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
    
    // Add event listeners to quick view buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            openQuickViewModal(productId); // Fixed typo
        });
    });
    
    // Update this in renderProducts function
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            addProductToCart(productId); // Changed from addToCart to addProductToCart
        });
    });
    
    // Update this in the modal button event listener
    // Add event listener for Add to Cart in quick view modal
}

// Function to generate rating stars
function generateRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    return starsHTML;
}

// Function to open quick view modal
function openQuickViewModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Set modal content
    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-image').alt = product.name;
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-rating').innerHTML = generateRatingStars(product.rating);
    document.getElementById('modal-product-reviews').textContent = `${Math.floor(product.rating * 10)} reviews`;
    document.getElementById('modal-product-price').innerHTML = product.originalPrice ? 
        `<span class="line-through text-gray-500 mr-2">₹${product.originalPrice.toFixed(2)}</span><span class="text-secondary">₹${product.price.toFixed(2)}</span>` : 
        `<span class="text-secondary">₹${product.price.toFixed(2)}</span>`;
    document.getElementById('modal-product-description').textContent = product.description;
    
    // Set sizes
    const sizesContainer = document.getElementById('modal-product-sizes');
    sizesContainer.innerHTML = '';
    product.sizes.forEach(size => {
        sizesContainer.innerHTML += `<button class="size-btn border border-gray-300 px-3 py-1 rounded hover:border-secondary">${size}</button>`;
    });
    
    // Reset quantity input to 1
    const quantityInput = document.getElementById('product-quantity');
    if (quantityInput) {
        quantityInput.value = 1;
    }
    
    // Show modal
    document.getElementById('quick-view-modal').classList.remove('hidden');
    
    // Initialize size buttons
    initializeSizeButtons();
}

// Function to add product to cart
// Replace the addProductToCart function with this version
function addProductToCart(productId, size = null, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Create a cart item in the format that cart.js expects
    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        description: product.description || '',
        quantity: quantity
    };
    
    // Add size if provided
    if (size) {
        cartItem.size = size;
    }
    
    // Use the global addToCart function from cart.js
    window.addToCart(cartItem);
    
    alert(`${product.name}${size ? ' (Size: ' + size + ')' : ''} has been added to your cart!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = total > 0 ? total : '';
    }
}
// Call updateCartCount() on page load
updateCartCount();

// Add size button functionality in quick view modal
function initializeSizeButtons() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all size buttons
            sizeButtons.forEach(btn => btn.classList.remove('border-secondary'));
            // Add active class to clicked button
            this.classList.add('border-secondary');
        });
    });
}

// Add event listener for Add to Cart in quick view modal
const addToCartModalBtn = document.getElementById('add-to-cart-modal');
if (addToCartModalBtn) {
    addToCartModalBtn.addEventListener('click', function() {
        // Get the currently open product
        const productName = document.getElementById('modal-product-name').textContent;
        const product = products.find(p => p.name === productName);
        if (!product) return;
        // Get selected size
        const selectedSizeBtn = document.querySelector('.size-btn.border-secondary');
        const selectedSize = selectedSizeBtn ? selectedSizeBtn.textContent : null;
        // Get quantity
        const quantityInput = document.getElementById('product-quantity');
        const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
        if (!selectedSize) {
            alert('Please select a size.');
            return;
        }
        // Add to cart properly using the addProductToCart function
        addProductToCart(product.id, selectedSize, quantity); // Changed from addToCart to addProductToCart
        // Close modal
        document.getElementById('quick-view-modal').classList.add('hidden');
    });
}

// Function to show error message
function showErrorMessage(message) {
    const container = document.querySelector('.container');
    if (container) {
        container.innerHTML = `
            <div class="text-center py-16">
                <h2 class="text-2xl font-serif font-bold text-red-500 mb-4">${message}</h2>
                <p class="text-gray-600 mb-8">Please try another collection or return to the collections page.</p>
                <a href="collections.html" class="bg-secondary text-white px-6 py-3 rounded-md hover:bg-secondary/90 transition-colors">
                    Back to Collections
                </a>
            </div>
        `;
    }
}