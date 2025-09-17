// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
});

// Collection filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all filter buttons and collection items
    const genderFilters = document.querySelectorAll('.gender-filter');
    const seasonFilters = document.querySelectorAll('.season-filter');
    const collectionItems = document.querySelectorAll('.collection-item');
    
    // Current active filters
    let activeGenderFilter = 'all';
    let activeSeasonFilter = 'all';
    
    // Function to update visible collections based on filters
    function updateCollections() {
        collectionItems.forEach(item => {
            const gender = item.dataset.gender;
            const season = item.dataset.season;
            const category = item.dataset.category;
            
            // Check if item matches all active filters
            const matchesGender = activeGenderFilter === 'all' || gender === activeGenderFilter;
            const matchesSeason = activeSeasonFilter === 'all' || season === activeSeasonFilter || season === 'all';
            
            // Show or hide based on filter match
            if (matchesGender && matchesSeason) {
                item.classList.add('show');
            } else {
                item.classList.remove('show');
            }
        });
    }
    
    // Gender filter click handlers
    genderFilters.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all gender filters
            genderFilters.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update active filter
            activeGenderFilter = this.dataset.filter;
            
            // Update collections
            updateCollections();
        });
    });
    
    // Season filter click handlers
    seasonFilters.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all season filters
            seasonFilters.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update active filter
            activeSeasonFilter = this.dataset.filter;
            
            // Update collections
            updateCollections();
        });
    });
});

// Collection data
const collections = [
    {
        id: 'winter-essentials',
        title: 'Winter Essentials Collection',
        description: 'Sophisticated, warm pieces for the modern gentleman.',
        image: 'https://i.pinimg.com/736x/92/aa/c0/92aac0395050dd2994d32416d2735213.jpg',
        gender: 'men',
        category: 'winter',
        itemCount: 16
    },
    {
        id: 'summer-vibes',
        title: 'Summer Vibes Collection',
        description: 'Light, breathable pieces for warm days.',
        image: 'https://i.pinimg.com/474x/bb/05/61/bb056144e2402e8925d59f48773e0c2e.jpg',
        gender: 'women',
        category: 'summer',
        itemCount: 12
    },
    {
        id: 'formal-elegance',
        title: 'Formal Elegance Collection',
        description: 'Sophisticated attire for special occasions.',
        image: 'https://i.pinimg.com/474x/95/b6/0a/95b60ae1d8429e6a0669c3293448d9bc.jpg',
        gender: 'men',
        category: 'formal',
        itemCount: 8
    },
    {
        id: 'casual-comfort',
        title: 'Casual Comfort Collection',
        description: 'Relaxed, everyday styles for maximum comfort.',
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8',
        gender: 'men',
        category: 'casual',
        itemCount: 14
    },
    {
        id: 'genz-trends',
        title: 'Gen Z Trends Collection',
        description: 'Bold, expressive styles for the new generation.',
        image: 'https://i.pinimg.com/474x/73/e9/7e/73e97ef255d49ff53bfa3743800934af.jpg',
        gender: 'women',
        category: 'genz',
        itemCount: 10
    },
   
];

// Initialize the collections grid
function initializeCollections() {
    const collectionsGrid = document.getElementById('collections-grid');
    if (!collectionsGrid) return;

    // Clear existing content
    collectionsGrid.innerHTML = '';

    // Render all collections initially
    renderCollections(collections);

    // Initialize filters
    initializeFilters();
}

// Render collections based on filters
function renderCollections(filteredCollections) {
    const collectionsGrid = document.getElementById('collections-grid');
    collectionsGrid.innerHTML = '';

    filteredCollections.forEach(collection => {
        const collectionCard = `
            <div class="collection-item show" data-gender="${collection.gender}" data-category="${collection.category}">
                <div class="collection-card bg-white overflow-hidden">
                    <div class="relative collection-image-container">
                        <img src="${collection.image}" alt="${collection.title}" 
                             class="collection-image w-full h-full object-cover">
                        <div class="absolute top-4 left-4">
                            <span class="bg-white text-secondary text-xs px-2 py-1 rounded-sm">
                                ${collection.gender === 'men' ? 'Men' : 'Women'}
                            </span>
                        </div>
                        <div class="absolute top-4 right-4">
                            <span class="bg-secondary text-white text-xs px-2 py-1 rounded-sm">
                                ${collection.category.charAt(0).toUpperCase() + collection.category.slice(1)}
                            </span>
                        </div>
                        <div class="collection-overlay">
                            <h3 class="text-xl font-serif font-bold mb-2">${collection.title}</h3>
                            <p class="text-sm text-gray-200 mb-4">${collection.description}</p>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-serif font-bold mb-2">${collection.title}</h3>
                        <p class="text-gray-600 mb-4">${collection.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="collection-count">${collection.itemCount} items</span>
                            <a href="collection-detail.html?id=${collection.id}" class="view-btn">
                                View Collection
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        collectionsGrid.innerHTML += collectionCard;
    });
}

// Initialize filter functionality
function initializeFilters() {
    let activeGenderFilter = 'all';
    let activeCategoryFilter = 'all';

    // Gender filter buttons
    const genderFilters = document.querySelectorAll('.gender-filter');
    genderFilters.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            genderFilters.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update filter value
            activeGenderFilter = button.getAttribute('data-filter');
            
            // Apply filters
            applyFilters(activeGenderFilter, activeCategoryFilter);
        });
    });

    // Category filter buttons
    const categoryFilters = document.querySelectorAll('.season-filter');
    categoryFilters.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            categoryFilters.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update filter value
            activeCategoryFilter = button.getAttribute('data-filter');
            
            // Apply filters
            applyFilters(activeGenderFilter, activeCategoryFilter);
        });
    });
}

// Apply filters to collections
function applyFilters(gender, category) {
    let filteredCollections = collections;

    // Apply gender filter
    if (gender !== 'all') {
        filteredCollections = filteredCollections.filter(collection => 
            collection.gender === gender
        );
    }

    // Apply category filter
    if (category !== 'all') {
        filteredCollections = filteredCollections.filter(collection => 
            collection.category === category
        );
    }

    // Render filtered collections
    renderCollections(filteredCollections);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeCollections);

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// Collection items page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the collection items page
    const collectionItemsGrid = document.getElementById('collection-items-grid');
    if (collectionItemsGrid) {
        const urlParams = new URLSearchParams(window.location.search);
        const collectionName = urlParams.get('collection');
        
        // Display collection details
        const collection = collections[collectionName];
        if (collection) {
            document.getElementById('collection-title').textContent = collection.title;
            document.getElementById('collection-description').textContent = collection.description;
    
            // Generate items grid
            collection.items.forEach(item => {
                collectionItemsGrid.innerHTML += `
                    <div class="bg-white overflow-hidden rounded-sm shadow-md">
                        <div class="relative">
                            <img src="${item.image}" alt="${item.name}" class="w-full h-80 object-cover">
                            <div class="absolute top-4 right-4">
                                <span class="bg-secondary text-white text-xs px-2 py-1 rounded-sm">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
                            </div>
                        </div>
                        <div class="p-6">
                            <h3 class="text-xl font-serif font-bold mb-2">${item.name}</h3>
                            <p class="text-gray-600 mb-4">${item.price}</p>
                            <button class="w-full py-2 bg-secondary text-white hover:bg-opacity-90 transition-colors">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                `;
            });
        } else {
            // Handle unknown collection
            document.getElementById('collection-title').textContent = 'Collection Not Found';
            document.getElementById('collection-description').textContent = 'The requested collection does not exist.';
        }
    }
});