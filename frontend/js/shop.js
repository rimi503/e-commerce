const dressesProducts = [

    
    {
        id: 1,
        name: "Elegant Summer Dress",
        category: "dresses",
        gender: "women",
        price: 1899.99,
        originalPrice: 2499.99,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 24,
        isNew: true,
        onSale: true,
        inStock: true,
        sizes: ["XS", "S", "M", "L"]
    },
    {
        id: 8,
        name: "Floral Maxi Dress",
        category: "dresses",
        gender: "women",
        price: 2199.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=746&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 9,
        isNew: true,
        onSale: false,
        inStock: true,
        sizes: ["XS", "S", "M", "L"]
    },
    {
        id: 12,
        name: "Summer Floral Dress",
        category: "dresses",
        gender: "women",
        price: 2299.99,
        originalPrice: 2799.99,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=687&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 10,
        isNew: true,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L"]
    },
];

// Tops category
const topsProducts = [
    {
        id: 2,
        name: "Loose knit",
        category: "tops",
        gender: "women",
        price: 899.99,
        originalPrice: 1299.99,
        image: "https://i.pinimg.com/736x/88/8b/11/888b118a46c3ed76b89d29e9e1d2321f.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Tight fit top",
        category: "tops",
        gender: "women",
        price: 799.99,
        originalPrice: 1099.99,
        image: "https://i.pinimg.com/736x/fc/19/77/fc1977a6392a0c8858b6af7a9b44723d.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "top" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        name: "Flowy sleeve top",
        category: "tops",
        gender: "women",
        price: 849.99,
        originalPrice: 1199.99,
        image: "https://i.pinimg.com/736x/72/e5/af/72e5af3e64857982388a7820f8863eda.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 5,
        name: "Ribbed top",
        category: "tops",
        gender: "women",
        price: 749.99,
        originalPrice: 999.99,
        image: "https://i.pinimg.com/736x/f4/ae/cd/f4aecd2e86461b32808aa714f68e91b2.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 10,
        name: "Printed Shirt",
        category: "tops",
        gender: "women",
        price: 699.99,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/43/d0/fb/43d0fbbb884c946e1b3990e133315c35.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 14,
        isNew: false,
        onSale: false,
        inStock: true,
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 16,
        name: "Aesthetic white top",
        category: "tops",
        gender: "women",
        price: 899.99,
        originalPrice: 1299.99,
        image: "https://i.pinimg.com/736x/ce/4e/16/ce4e167f4f0caa5eeba338883df345ff.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
];

// Bottoms category
const bottomsProducts = [
    {
        id: 6,
        name: "High-Waisted Jeans",
        category: "bottoms",
        gender: "women",
        price: 1499.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 32,
        isNew: false,
        onSale: false,
        inStock: true,
        sizes: ["S", "M", "L"]
    },
    {
        id: 11,
        name: "Wide-Leg Pants",
        category: "bottoms",
        gender: "men",
        price: 1299.99,
        originalPrice: 1699.99,
        image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 11,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L"]
    },
    {
        id: 17,
        name: "Blue cargo jeans",
        category: "bottoms",
        gender: "women",
        price: 1599.99,
        originalPrice: 1999.99,
        image: "https://i.pinimg.com/736x/4f/36/eb/4f36ebb6253ce181be18549c7350398f.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 18,
        name: "black cargo jeans",
        category: "bottoms",
        gender: "women",
        price: 1649.99,
        originalPrice: 2099.99,
        image: "https://i.pinimg.com/736x/e0/6b/6e/e06b6e247e3ff1c80eff5c15a884ef0d.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 19,
        name: "beige cargo jeans",
        category: "bottoms", // Changed from "jeans" to "bottoms"
        gender: "women",
        price: 1549.99,
        originalPrice: 1999.99,
        image: "https://i.pinimg.com/736x/a4/b5/dc/a4b5dcb516a9e6d5865fd28d96237cd5.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 20,
        name: "flare jeans",
        category: "bottoms",
        gender: "women",
        price: 1499.99,
        originalPrice: 1899.99,
        image: "https://i.pinimg.com/736x/d1/f6/bf/d1f6bfbe3985d1b16c6a5ced701c8572.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 22,
        name: "light flare jeans",
        category: "bottoms",
        gender: "women",
        price: 1399.99,
        originalPrice: 1799.99,
        image: "https://i.pinimg.com/736x/d7/c1/c8/d7c1c8b16728c39f787a4f101e2726fa.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 23,
        name: "Dark flare jeans",
        category: "bottoms",
        gender: "women",
        price: 1449.99,
        originalPrice: 1899.99,
        image: "https://i.pinimg.com/736x/9a/16/e4/9a16e4164a3f8e4bffca032f90fb0a65.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 24,
        name: "Printed baggy jeans",
        category: "bottoms",
        gender: "women",
        price: 1699.99,
        originalPrice: 2199.99,
        image: "https://i.pinimg.com/736x/f2/57/fc/f257fc66203f50dfa94c23ea4476ad3a.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 25,
        name: "baggy jeans",
        category: "bottoms",
        gender: "women",
        price: 1599.99,
        originalPrice: 1999.99,
        image: "https://i.pinimg.com/736x/74/e1/71/74e171c328f538a456a83f1c99a4ae9c.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "bottom" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 26,
        name: "Straight cut jeans",
        category: "bottoms",
        gender: "women",
        price: 1499.99,
        originalPrice: 1899.99,
        image: "https://i.pinimg.com/736x/a7/2e/a0/a72ea02b3931932d8b4efb19e901d426.jpg",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 18,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
];

// Outerwear category
const outerwearProducts = [
    {
        id: 7,
        name: "Oversized Knit Sweater",
        category: "outerwear",
        gender: "men",
        price: 2499.99,
        originalPrice: 2999.99,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 15,
        isNew: true,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 9,
        name: "Leather Jacket",
        category: "outerwear",
        gender: "men",
        price: 2899.99,
        originalPrice: 3499.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 27,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
];

// T-shirts category
const tshirtsProducts = [
    {
        id: 13,
        name: "Men's Classic T-Shirt",
        category: "tshirts",
        gender: "men",
        price: 599.99,
        originalPrice: 799.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 42,
        isNew: false,
        onSale: true,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 15,
        name: "Men's Graphic T-Shirt",
        category: "tshirts",
        gender: "women",
        price: 649.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 4,
        reviews: 18,
        isNew: true,
        onSale: false,
        inStock: true,
        sizes: ["S", "M", "L", "XL"]
    },
];

// Shirts category
const shirtsProducts = [
    {
        id: 14,
        name: "Men's Formal Shirt",
        category: "shirts",
        gender: "men",
        price: 1299.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=765&q=80",
        imageSize: { height: "80", objectFit: "cover", objectPosition: "center" },
        rating: 5,
        reviews: 28,
        isNew: true,
        onSale: false,
        inStock: true,
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
];

// Combine all products into a single array for use in the existing code
const products = [
    ...dressesProducts,
    ...topsProducts,
    ...bottomsProducts,
    ...outerwearProducts,
    ...tshirtsProducts,
    ...shirtsProducts
];
document.addEventListener('DOMContentLoaded', function() {
    // Only run this code on the shop page
    if (!window.location.pathname.includes('shop.html')) return;
    
    const productsContainer = document.getElementById('products-grid');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const genderFilters = document.querySelectorAll('.gender-filter');
    const sortSelect = document.getElementById('sort');
    const productsCountElement = document.getElementById('products-count');
    const totalProductsElement = document.getElementById('total-products');
    
    // Get price range checkboxes
    const priceRangeCheckboxes = document.querySelectorAll('#price-under-1000, #price-1000-1500, #price-1500-2000, #price-over-2000');
    
    // Get size filter checkboxes - add these to your HTML if not already present
    const sizeFilters = document.querySelectorAll('.size-filter');
    
    // Update product count display
    if (productsCountElement && totalProductsElement) {
        productsCountElement.textContent = products.length;
        totalProductsElement.textContent = products.length;
    }
    
    // Initialize with all products
    renderProducts(products);
    
    // Track active filters
    let activeCategory = 'all';
    let activeGender = 'all';
    let activePriceRange = null; // Track active price range
    let activeSize = null; // Track active size
    
    // Gender filter functionality
    genderFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const gender = this.getAttribute('data-gender');
            activeGender = gender;
            
            // Update active filter styling
            genderFilters.forEach(f => {
                f.classList.remove('bg-accent', 'text-white');
                f.classList.add('bg-white', 'text-dark');
            });
            this.classList.remove('bg-white', 'text-dark');
            this.classList.add('bg-accent', 'text-white');
            
            // Apply filters
            applyFilters();
        });
    });
    
    // Category filter functionality
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            activeCategory = category;
            
            // Update active filter styling
            categoryFilters.forEach(f => {
                f.classList.remove('bg-accent', 'text-white');
                f.classList.add('bg-white', 'text-dark');
            });
            this.classList.remove('bg-white', 'text-dark');
            this.classList.add('bg-accent', 'text-white');
            
            // Apply filters
            applyFilters();
        });
    });
    
    // Size filter functionality
    sizeFilters.forEach(filter => {
        filter.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent any default button behavior
            const size = this.getAttribute('data-size');
            
            // Toggle size selection
            if (activeSize === size) {
                activeSize = null;
                this.classList.remove('bg-accent', 'text-white');
                this.classList.add('bg-white', 'text-dark');
            } else {
                activeSize = size;
                
                // Update active filter styling
                sizeFilters.forEach(f => {
                    f.classList.remove('bg-accent', 'text-white');
                    f.classList.add('bg-white', 'text-dark');
                });
                this.classList.remove('bg-white', 'text-dark');
                this.classList.add('bg-accent', 'text-white');
            }
            
            console.log('Selected size:', activeSize); // Debug log
            
            // Apply filters
            applyFilters();
            
            // Scroll to middle of the page
            const windowHeight = window.innerHeight;
            window.scrollTo({
                top: windowHeight / 2,
                behavior: 'smooth'
            });
        });
    });
    
    // Add event listeners to price range checkboxes - make them work like radio buttons
    priceRangeCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            // If this checkbox was checked
            if (this.checked) {
                // Uncheck all other price range checkboxes
                priceRangeCheckboxes.forEach(cb => {
                    if (cb !== this) {
                        cb.checked = false;
                    }
                });
                activePriceRange = this.id;
            } else {
                // If unchecked, clear the active price range
                activePriceRange = null;
            }
            
            // Apply filters
            applyFilters();
            
            // Scroll to middle of the page (half of the top)
            const windowHeight = window.innerHeight;
            window.scrollTo({
                top: windowHeight / 2,
                behavior: 'smooth'
            });
        });
    });
    
    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            // Apply filters
            applyFilters();
            
            // Scroll to middle of the page (half of the top)
            const windowHeight = window.innerHeight;
            window.scrollTo({
                top: windowHeight / 2,
                behavior: 'smooth'
            });
        });
    }
    
    // Function to apply all filters and sorting
    function applyFilters() {
        let filteredProducts = [...products];
        
        // Apply category filter
        if (activeCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === activeCategory);
        }
        
        // Apply gender filter
        if (activeGender !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.gender === activeGender);
        }
        
        // Apply size filter - make sure this works correctly
        if (activeSize) {
            filteredProducts = filteredProducts.filter(product => {
                // Check if product has sizes array and it includes the active size
                return product.sizes && Array.isArray(product.sizes) && product.sizes.includes(activeSize);
            });
            console.log('Filtering by size:', activeSize, 'Products count:', filteredProducts.length);
        }
        
        // Apply price range filter based on active price range
        if (activePriceRange) {
            switch (activePriceRange) {
                case 'price-under-1000':
                    filteredProducts = filteredProducts.filter(product => product.price < 1000);
                    break;
                case 'price-1000-1500':
                    filteredProducts = filteredProducts.filter(product => product.price >= 1000 && product.price <= 1500);
                    break;
                case 'price-1500-2000':
                    filteredProducts = filteredProducts.filter(product => product.price > 1500 && product.price <= 2000);
                    break;
                case 'price-over-2000':
                    filteredProducts = filteredProducts.filter(product => product.price > 2000);
                    break;
            }
        }
        
        // Apply sorting
        const sortOption = sortSelect ? sortSelect.value : 'newest';
        filteredProducts = sortProducts(filteredProducts, sortOption);
        
        // Update product count
        if (productsCountElement) {
            productsCountElement.textContent = filteredProducts.length;
        }
        
        // Render the filtered products
        renderProducts(filteredProducts);
    }
});

// Sort products based on selected option
function sortProducts(products, sortOption) {
    const productsCopy = [...products];
    
    switch (sortOption) {
        case 'price-low-high':
            return productsCopy.sort((a, b) => a.price - b.price);
        case 'price-high-low':
            return productsCopy.sort((a, b) => b.price - a.price);
        case 'newest':
            return productsCopy.filter(p => p.isNew).concat(productsCopy.filter(p => !p.isNew));
        case 'rating':
            return productsCopy.sort((a, b) => b.rating - a.rating);
        case 'best-selling':
            // For demo purposes, we'll just sort by reviews count
            return productsCopy.sort((a, b) => b.reviews - a.reviews);
        default:
            return productsCopy;
    }
}

// Render products to the page
function renderProducts(products) {
    const productsContainer = document.getElementById('products-grid'); // Changed from products-container to products-grid
    if (!productsContainer) return;
    
    if (products.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-span-full text-center py-12">
                <p class="text-gray-500">No products found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    let productsHTML = '';
    
    products.forEach(product => {
        // Create price HTML with discount if applicable
        let priceHTML = '';
        if (product.originalPrice && product.originalPrice > product.price) {
            priceHTML = `
                <span class="font-medium">₹${product.price.toFixed(2)}</span>
                <span class="text-gray-500 line-through ml-2">₹${product.originalPrice.toFixed(2)}</span>
            `;
        } else {
            priceHTML = `<span class="font-medium">₹${product.price.toFixed(2)}</span>`;
        }
        
        // Create badge HTML if product is new or on sale
        let badgeHTML = '';
        if (product.isNew) {
            badgeHTML = '<span class="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 text-xs">NEW</span>';
        } else if (product.onSale) {
            badgeHTML = '<span class="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs">SALE</span>';
        }
        
        // Use the imageSize property from the product
        const imageSize = product.imageSize || { height: "80", objectFit: "cover", objectPosition: "center" };
        
        productsHTML += `
            <div class="group bg-white p-4 shadow-sm">
                <div class="relative overflow-hidden mb-4">
                    ${badgeHTML}
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-${imageSize.height} object-${imageSize.objectFit} object-${imageSize.objectPosition} mx-auto transition-transform duration-500 group-hover:scale-105">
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
                    <span class="text-gray-500 text-xs ml-2">(${product.reviews})</span>
                </div>
                <div class="flex items-center">
                    ${priceHTML}
                </div>
            </div>
        `;
    });
    
    productsContainer.innerHTML = productsHTML;
    
    // Add event listeners to the "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            if (product) {
                alert(`Added ${product.name} to cart!`);
                // Inside the add-to-cart-btn click event listener
                addToCart(product); // Make sure this line is not commented out
            }
        });
    });
    
    // Add event listeners to the "Quick View" buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', function() {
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

// Make products available globally
window.products = products;

// Add event listeners to wishlist buttons
function addWishlistEventListeners() {
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            if (window.wishlistFunctions) {
                if (window.wishlistFunctions.isInWishlist(productId.toString())) {
                    window.wishlistFunctions.removeFromWishlist(productId.toString());
                } else {
                    window.wishlistFunctions.addToWishlist(productId.toString());
                }
                window.wishlistFunctions.updateWishlistUI();
            } else {
                console.error('Wishlist functions not available');
            }
        });
    });
}

// Call this function after rendering products
addWishlistEventListeners();
