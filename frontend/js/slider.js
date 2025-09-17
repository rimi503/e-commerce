document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active-dot'));
        dots[currentSlide].classList.add('active-dot');
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        
        // Animate current slide out
        gsap.to(slides[currentSlide], {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
        });

        // Animate next slide in
        gsap.to(slides[nextIndex], {
            opacity: 1,
            duration: 1,
            ease: "power2.inOut"
        });

        // Update current slide
        slides[currentSlide].classList.remove('active');
        slides[nextIndex].classList.add('active');
        currentSlide = nextIndex;
        updateDots();
    }

    // Function to handle dot clicks
    window.currentSlide = function(index) {
        if (index - 1 === currentSlide) return;
        
        clearInterval(slideInterval);
        
        // Animate current slide out
        gsap.to(slides[currentSlide], {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
        });

        // Animate next slide in
        gsap.to(slides[index - 1], {
            opacity: 1,
            duration: 1,
            ease: "power2.inOut"
        });

        // Update current slide
        slides[currentSlide].classList.remove('active');
        slides[index - 1].classList.add('active');
        currentSlide = index - 1;
        updateDots();
        
        // Restart interval
        slideInterval = setInterval(nextSlide, 3000);
    };

    // Start automatic slideshow
    let slideInterval = setInterval(nextSlide, 3000);

    // Pause slideshow on hover
    const heroSection = document.querySelector('.hero-section');
    heroSection.addEventListener('mouseenter', () => clearInterval(slideInterval));
    heroSection.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 3000);
    });
});