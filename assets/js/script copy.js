// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initScrollToTop();
    initIntersectionObserver();
    initMobileMenu();
    initSmoothScroll();
});

// Sticky Navbar
function initNavbar() {
    const header = document.querySelector('.header');
    const scrollThreshold = 100;

    window.addEventListener('scroll', function() {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
}

// Scroll to Top Button
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const scrollThreshold = 200;

    window.addEventListener('scroll', function() {
        if (window.scrollY > scrollThreshold) {
            scrollToTopBtn.classList.add('active');
        } else {
            scrollToTopBtn.classList.remove('active');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Intersection Observer for Fade-in Animations
function initIntersectionObserver() {
    // Add fade-in class to all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
    });

    // Add fade-in class to grid items
    const gridItems = document.querySelectorAll('.service-card, .testimonial-card, .gallery-item, .blog-card');
    gridItems.forEach(item => {
        item.classList.add('fade-in');
    });

    // Create Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Smooth Scrolling for Navbar Links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a, .footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Check if the link has a hash
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Form Submission Handler
document.querySelector('.appointment-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In a real application, you would send the form data to a server
    // For this example, we'll just show a success message
    alert('Thank you for booking an appointment! We will contact you shortly to confirm.');
    this.reset();
});

// Before-After Gallery Interaction
const galleryItems = document.querySelectorAll('.before-after');
galleryItems.forEach(item => {
    const beforeImg = item.querySelector('.before');
    const afterImg = item.querySelector('.after');
    
    // Set initial state
    afterImg.style.position = 'absolute';
    afterImg.style.top = '0';
    afterImg.style.left = '0';
    afterImg.style.opacity = '0';
    
    // Toggle between before and after on hover
    item.addEventListener('mouseenter', () => {
        beforeImg.style.opacity = '0';
        afterImg.style.opacity = '1';
    });
    
    item.addEventListener('mouseleave', () => {
        beforeImg.style.opacity = '1';
        afterImg.style.opacity = '0';
    });
});







        document.addEventListener('DOMContentLoaded', function() {
            // Testimonial Slider
            const sliderTrack = document.querySelector('.slider-track');
            const slides = document.querySelectorAll('.testimonial-slide');
            const dots = document.querySelectorAll('.dot');
            const prevBtn = document.querySelector('.slider-prev');
            const nextBtn = document.querySelector('.slider-next');
            
            let currentSlide = 0;
            const slideCount = slides.length;
            
            // Set initial position
            updateSlider();
            
            // Event listeners for navigation
            prevBtn.addEventListener('click', function() {
                currentSlide = (currentSlide - 1 + slideCount) % slideCount;
                updateSlider();
            });
            
            nextBtn.addEventListener('click', function() {
                currentSlide = (currentSlide + 1) % slideCount;
                updateSlider();
            });
            
            // Event listeners for dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', function() {
                    currentSlide = index;
                    updateSlider();
                });
            });
            
            // Auto slide every 5 seconds
            setInterval(function() {
                currentSlide = (currentSlide + 1) % slideCount;
                updateSlider();
            }, 5000);
            
            // Update slider position and active dot
            function updateSlider() {
                sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                // Update active dot
                dots.forEach((dot, index) => {
                    if (index === currentSlide) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }
            
            // FAQ Accordion functionality
            const accordionItems = document.querySelectorAll('.accordion-item');
            
            accordionItems.forEach(item => {
                const header = item.querySelector('.accordion-header');
                
                header.addEventListener('click', () => {
                    // Toggle current item
                    item.classList.toggle('active');
                    
                    // Close all other items
                    accordionItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                });
            });
            
            // Open first accordion item by default
            if (accordionItems.length > 0) {
                accordionItems[0].classList.add('active');
            }
        });