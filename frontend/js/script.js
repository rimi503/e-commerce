// Initialize Locomotive Scroll if available
if (typeof LocomotiveScroll !== 'undefined') {
    const scrollContainer = document.querySelector('[data-scroll-container]');
    if (scrollContainer) {
        const scroll = new LocomotiveScroll({
            el: scrollContainer,
            smooth: true,
            multiplier: 1,
            lerp: 0.09
        });
    } else {
        console.warn('LocomotiveScroll: No scroll container found');
    }
} else {
    console.warn('LocomotiveScroll is not available. Smooth scrolling will not be enabled.');
}

// Existing slider functionality
let slideIndex = 1;

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    // Add null checks before accessing properties
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");
    
    if (!slides || slides.length === 0) return;
    
    if (n > dots.length) {slideIndex = 1}
    if (n < 1) {slideIndex = dots.length}
    
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }
    
    dots[slideIndex-1].className += " active-dot";
    
    for (let i = 0; i < slides.length; i++) {
        if (slides[i]) {
            slides[i].className = slides[i].className.replace(" active", "");
        }
    }
    
    if (dots && dots.length > 0) {
        for (let i = 0; i < dots.length; i++) {
            if (dots[i]) {
                dots[i].className = dots[i].className.replace(" active", "");
            }
        }
        if (dots[slideIndex-1]) {
            dots[slideIndex-1].className += " active";
        }
    }
    
    if (slides[slideIndex-1]) {
        slides[slideIndex-1].className += " active";
    }
}

// Auto slide
setInterval(() => {
    currentSlide(slideIndex + 1);
}, 5000);

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    // Add mobile menu functionality if needed
});

 // Mobile menu toggle
 document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Category filtering functionality
    const categoryFilters = document.querySelectorAll('.category-filter');
    const productItems = document.querySelectorAll('.product-item');
    const allFilter = document.getElementById('category-all');
    
    // Function to update product visibility based on selected categories
    function updateProductVisibility() {
        // Get all checked category filters except "All"
        const checkedCategories = Array.from(categoryFilters)
            .filter(filter => filter.checked && filter.dataset.category !== 'all')
            .map(filter => filter.dataset.category);
        
        // If "All" is checked or no specific category is checked, show all products
        const showAll = allFilter.checked || checkedCategories.length === 0;
        
        // Update product visibility
        productItems.forEach(product => {
            const productCategory = product.dataset.category;
            if (showAll || checkedCategories.includes(productCategory)) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
        
        // Update product count
        updateProductCount();
    }
    
    // Function to update the product count display
    function updateProductCount() {
        const visibleProducts = Array.from(productItems).filter(
            product => product.style.display !== 'none'
        ).length;
        
        const countDisplay = document.querySelector('.text-gray-600.mb-4.md\\:mb-0');
        if (countDisplay) {
            countDisplay.textContent = `Showing 1-${visibleProducts} of ${productItems.length} products`;
        }
    }
    
    // Add event listeners to category filters
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', function() {
            // If "All" is checked, uncheck other categories
            if (this.dataset.category === 'all' && this.checked) {
                categoryFilters.forEach(f => {
                    if (f.dataset.category !== 'all') {
                        f.checked = false;
                    }
                });
            } 
            // If a specific category is checked, uncheck "All"
            else if (this.dataset.category !== 'all' && this.checked) {
                allFilter.checked = false;
            }
            
            // If no category is checked, check "All"
            const anyChecked = Array.from(categoryFilters).some(f => f.checked);
            if (!anyChecked) {
                allFilter.checked = true;
            }
            
            updateProductVisibility();
        });
    });
    
    // Initialize product visibility
    updateProductVisibility();
});

function updateProductVisibility() {
    // Add null check before accessing checked property
    const categoryRadio = document.querySelector('input[name="category"]:checked');
    if (categoryRadio) {
        const selectedCategory = categoryRadio.value;
        if (showAll || checkedCategories.includes(productCategory)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    };
    
    // Update product count
    updateProductCount();
}