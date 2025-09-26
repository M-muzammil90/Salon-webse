  // Mobile menu toggle functionality
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const body = document.body;

menuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    body.classList.toggle('no-scroll'); // Prevents scrolling when menu is open
});

// Close mobile menu when clicking on a link
const mobileLinks = document.querySelectorAll('.mobile-nav-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Delay to allow for navigation before menu closes
        setTimeout(() => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            body.classList.remove('no-scroll');
        }, 300);
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);
    
    if (!isClickInsideMenu && !isClickOnToggle && mobileMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.classList.remove('no-scroll');
    }
});

// Desktop dropdown functionality (hover-based)
const desktopDropdown = document.querySelector('.nav .dropdown');
const desktopDropdownToggle = document.getElementById('pagesDropdown');
const desktopDropdownMenu = document.querySelector('.dropdown-menu');

// Handle hover for dropdown on desktop
if (desktopDropdown) {
    desktopDropdown.addEventListener('mouseenter', () => {
        desktopDropdown.classList.add('active');
    });
    desktopDropdown.addEventListener('mouseleave', () => {
        desktopDropdown.classList.remove('active');
    });
}

// Mobile dropdown functionality (click-based)
const mobileDropdownToggle = document.querySelector('.mobile-dropdown-toggle');
const mobileDropdownMenu = document.querySelector('.mobile-dropdown-menu');

if (mobileDropdownToggle) {
    mobileDropdownToggle.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default link behavior
        
        // Close other open dropdowns
        document.querySelectorAll('.mobile-dropdown-menu').forEach(menu => {
            if (menu !== mobileDropdownMenu) {
                menu.style.display = 'none';
            }
        });

        // Toggle the current dropdown
        mobileDropdownMenu.style.display = mobileDropdownMenu.style.display === 'block' ? 'none' : 'block';
    });
}


// section-hero
    // Hero Slider Functionality
        document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.slide');
            const dots = document.querySelectorAll('.slider-dot');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            const menuToggle = document.querySelector('.menu-toggle');
            const navLinks = document.querySelector('.nav-links');
            let currentSlide = 0;
            let slideInterval;

            // Function to show a specific slide
            function showSlide(n) {
                slides.forEach(slide => slide.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                currentSlide = (n + slides.length) % slides.length;
                
                slides[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
            }

            // Function to show next slide
            function nextSlide() {
                showSlide(currentSlide + 1);
            }

            // Function to show previous slide
            function prevSlide() {
                showSlide(currentSlide - 1);
            }

            // Start automatic sliding
            function startSlideShow() {
                slideInterval = setInterval(nextSlide, 5000);
            }

            // Stop automatic sliding
            function stopSlideShow() {
                clearInterval(slideInterval);
            }

            // Event listeners for navigation
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopSlideShow();
                startSlideShow();
            });

            prevBtn.addEventListener('click', () => {
                prevSlide();
                stopSlideShow();
                startSlideShow();
            });

            // Event listeners for dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    showSlide(index);
                    stopSlideShow();
                    startSlideShow();
                });
            });

            // Mobile menu toggle
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                menuToggle.querySelector('i').classList.toggle('fa-bars');
                menuToggle.querySelector('i').classList.toggle('fa-times');
            });

            // Header scroll effect
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    document.querySelector('header').classList.add('scrolled');
                } else {
                    document.querySelector('header').classList.remove('scrolled');
                }
            });

            // Start the slideshow
            startSlideShow();
        });
// hero-section
   // Hero Slider Functionality
     
// Beauty Clinic Interactive JavaScript

// Global slider variables
let currentSlideIndex = 0;
let currentHeroSlideIndex = 0;
const totalSlides = 4;
const totalHeroSlides = 3;
let heroSliderAutoPlay;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive elements
    initNavigation();
    initSmoothScrolling();
    initAnimations();
    initImageHoverEffects();
    initButtonInteractions();
    initFormHandling();
    initCounter();
    initTestimonialSlider();
    initGalleryModal();
    initTestimonialsSlider();
    initHeroSlider();
    initImageHandling();
});

// Initialize image handling
function initImageHandling() {
    const images = document.querySelectorAll('.main-hero-image img');
    
    images.forEach(img => {
        // Handle successful load
        img.addEventListener('load', function() {
            this.style.display = 'block';
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('image-placeholder')) {
                placeholder.style.display = 'none';
            }
        });
        
        // Handle error
        img.addEventListener('error', function() {
            this.style.display = 'none';
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('image-placeholder')) {
                placeholder.style.display = 'flex';
            }
        });
        
        // Check if image is already loaded (cached)
        if (img.complete) {
            if (img.naturalWidth > 0) {
                img.style.display = 'block';
                const placeholder = img.nextElementSibling;
                if (placeholder && placeholder.classList.contains('image-placeholder')) {
                    placeholder.style.display = 'none';
                }
            } else {
                img.style.display = 'none';
                const placeholder = img.nextElementSibling;
                if (placeholder && placeholder.classList.contains('image-placeholder')) {
                    placeholder.style.display = 'flex';
                }
            }
        }
    });
}

// Initialize hero slider
function initHeroSlider() {
    // Start auto-slide every 6 seconds
    startHeroAutoSlide();
    
    // Pause auto-slide on hover
    const heroSection = document.querySelector('.hero-slider-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopHeroAutoSlide);
        heroSection.addEventListener('mouseleave', startHeroAutoSlide);
    }
}

// Start hero auto-slide
function startHeroAutoSlide() {
    heroSliderAutoPlay = setInterval(() => {
        changeHeroSlide(1);
    }, 6000);
}

// Stop hero auto-slide
function stopHeroAutoSlide() {
    clearInterval(heroSliderAutoPlay);
}

// Change hero slide function
function changeHeroSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and dot
    slides[currentHeroSlideIndex].classList.remove('active');
    if (dots[currentHeroSlideIndex]) {
        dots[currentHeroSlideIndex].classList.remove('active');
    }
    
    // Update slide index
    currentHeroSlideIndex += direction;
    
    // Handle wrap around
    if (currentHeroSlideIndex >= totalHeroSlides) {
        currentHeroSlideIndex = 0;
    } else if (currentHeroSlideIndex < 0) {
        currentHeroSlideIndex = totalHeroSlides - 1;
    }
    
    // Add active class to new slide and dot
    slides[currentHeroSlideIndex].classList.add('active');
    if (dots[currentHeroSlideIndex]) {
        dots[currentHeroSlideIndex].classList.add('active');
    }
}

// Set specific hero slide
function setHeroSlide(slideIndex) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and dot
    slides[currentHeroSlideIndex].classList.remove('active');
    if (dots[currentHeroSlideIndex]) {
        dots[currentHeroSlideIndex].classList.remove('active');
    }
    
    // Update slide index
    currentHeroSlideIndex = slideIndex;
    
    // Add active class to new slide and dot
    slides[currentHeroSlideIndex].classList.add('active');
    if (dots[currentHeroSlideIndex]) {
        dots[currentHeroSlideIndex].classList.add('active');
    }
    
    // Restart auto-slide
    stopHeroAutoSlide();
    startHeroAutoSlide();
}

// Initialize testimonials slider
function initTestimonialsSlider() {
    // Auto-slide every 5 seconds
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// Change slide function
function changeSlide(direction) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Update slide index
    currentSlideIndex += direction;
    
    // Handle wrap around
    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// Go to specific slide
function currentSlide(slideIndex) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Update slide index
    currentSlideIndex = slideIndex - 1;
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Change navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.treatment-card, .service-item, .step-item, .result-item, .team-member, .gallery-item, .showcase-item');
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
}

// Image hover effects
function initImageHoverEffects() {
    const imageItems = document.querySelectorAll('.gallery-item, .service-item, .result-item, .showcase-item');
    
    imageItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.08)';
        });
    });
}

// Button interactions
function initButtonInteractions() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .appointment-btn');
    
    buttons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Add hover animation
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Form handling (for appointment booking)
function initFormHandling() {
    const appointmentButtons = document.querySelectorAll('.appointment-btn, .btn-primary');
    
    appointmentButtons.forEach(button => {
        if (button.textContent.includes('Book') || button.textContent.includes('Schedule')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                showAppointmentModal();
            });
        }
    });
}

// Show appointment booking modal
function showAppointmentModal() {
    // Create modal if it doesn't exist
    let modal = document.getElementById('appointmentModal');
    if (!modal) {
        modal = createAppointmentModal();
        document.body.appendChild(modal);
    }
    
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Create appointment modal
function createAppointmentModal() {
    const modal = document.createElement('div');
    modal.id = 'appointmentModal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>Book Your Consultation</h2>
                <form class="appointment-form">
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" required>
                    </div>
                    <div class="form-group">
                        <label for="service">Service Interest</label>
                        <select id="service" name="service" required>
                            <option value="">Select a service</option>
                            <option value="facial">Facial Treatments</option>
                            <option value="anti-aging">Anti-Aging</option>
                            <option value="skin-rejuvenation">Skin Rejuvenation</option>
                            <option value="body-treatments">Body Treatments</option>
                            <option value="consultation">General Consultation</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="date">Preferred Date</label>
                        <input type="date" id="date" name="date" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Additional Message</label>
                        <textarea id="message" name="message" rows="3"></textarea>
                    </div>
                    <button type="submit" class="btn-primary">Book Appointment</button>
                </form>
            </div>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        <style>
            #appointmentModal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 9999;
                display: none;
                transition: opacity 0.3s ease;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 20px;
            }
            
            .modal-content {
                background: white;
                border-radius: 20px;
                padding: 2rem;
                max-width: 500px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from {
                    transform: translateY(-50px) scale(0.9);
                    opacity: 0;
                }
                to {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
            }
            
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1.5rem;
                font-size: 2rem;
                cursor: pointer;
                color: #999;
                transition: color 0.3s ease;
            }
            
            .modal-close:hover {
                color: #333;
            }
            
            .appointment-form .form-group {
                margin-bottom: 1.5rem;
            }
            
            .appointment-form label {
                display: block;
                margin-bottom: 0.5rem;
                color: #2c1810;
                font-weight: 600;
            }
            
            .appointment-form input,
            .appointment-form select,
            .appointment-form textarea {
                width: 100%;
                padding: 12px 15px;
                border: 2px solid #e8ddd4;
                border-radius: 10px;
                font-size: 1rem;
                transition: border-color 0.3s ease;
                font-family: inherit;
            }
            
            .appointment-form input:focus,
            .appointment-form select:focus,
            .appointment-form textarea:focus {
                outline: none;
                border-color: #ff7800;
            }
            
            .appointment-form button {
                width: 100%;
                margin-top: 1rem;
            }
        </style>
    `;
    
    if (!document.getElementById('modalStyles')) {
        const styleElement = document.createElement('div');
        styleElement.id = 'modalStyles';
        styleElement.innerHTML = modalStyles;
        document.head.appendChild(styleElement);
    }
    
    // Add event listeners
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    const form = modal.querySelector('.appointment-form');
    
    closeBtn.addEventListener('click', function() {
        hideModal();
    });
    
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            hideModal();
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleAppointmentSubmission(form);
    });
    
    function hideModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
    
    return modal;
}

// Handle appointment form submission
function handleAppointmentSubmission(form) {
    const formData = new FormData(form);
    const appointmentData = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Booking...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showSuccessMessage();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
        
        // Hide modal after success
        setTimeout(() => {
            document.getElementById('appointmentModal').style.display = 'none';
        }, 2000);
    }, 1500);
}

// Show success message
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ff7800, #e56a00);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(255, 120, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        ">
            <i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>
            Appointment request sent successfully! We'll contact you soon.
        </div>
        <style>
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        </style>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            successDiv.remove();
        }, 300);
    }, 3000);
}

// Animated counter for statistics
function initCounter() {
    const counterElements = [
        { element: createCounterElement('500+', 'Happy Clients'), target: 500 },
        { element: createCounterElement('50+', 'Expert Staff'), target: 50 },
        { element: createCounterElement('10+', 'Years Experience'), target: 10 },
        { element: createCounterElement('95%', 'Success Rate'), target: 95 }
    ];
    
    // Add counter section to the page
    const counterSection = document.createElement('section');
    counterSection.className = 'counter-section';
    counterSection.innerHTML = `
        <div class="container">
            <div class="counter-grid" id="counterGrid">
                ${counterElements.map(item => item.element).join('')}
            </div>
        </div>
        <style>
            .counter-section {
                padding: 60px 0;
                background: linear-gradient(135deg, #2c1810, #4a3429);
                color: white;
            }
            .counter-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 2rem;
                text-align: center;
            }
            .counter-item {
                padding: 2rem 1rem;
            }
            .counter-number {
                font-size: 3rem;
                font-weight: bold;
                color: #ff7800;
                display: block;
                margin-bottom: 0.5rem;
            }
            .counter-label {
                font-size: 1.1rem;
                color: white;
            }
        </style>
    `;
    
    // Insert counter section after treatments section
    const treatmentsSection = document.querySelector('.treatments-section');
    if (treatmentsSection) {
        treatmentsSection.parentNode.insertBefore(counterSection, treatmentsSection.nextSibling);
        
        // Animate counters when in view
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    counterObserver.unobserve(entry.target);
                }
            });
        });
        
        counterObserver.observe(counterSection);
    }
}

function createCounterElement(finalText, label) {
    return `
        <div class="counter-item">
            <span class="counter-number" data-target="${finalText}">${finalText}</span>
            <span class="counter-label">${label}</span>
        </div>
    `;
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    counters.forEach(counter => {
        const target = counter.getAttribute('data-target');
        const numericTarget = parseInt(target.replace(/\D/g, ''));
        let current = 0;
        const increment = numericTarget / 50;
        const suffix = target.replace(/\d/g, '');
        
        const updateCounter = () => {
            if (current < numericTarget) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Simple testimonial slider
function initTestimonialSlider() {
    const testimonials = [
        {
            text: "The transformation has been incredible. I feel more confident than ever!",
            author: "Sarah M.",
            treatment: "Skin Rejuvenation"
        },
        {
            text: "Professional staff and amazing results. Highly recommended!",
            author: "Jennifer L.",
            treatment: "Anti-Aging Treatment"
        },
        {
            text: "The best decision I've made for my self-care routine.",
            author: "Maria R.",
            treatment: "Facial Enhancement"
        }
    ];
    

    
    // Insert testimonial section
    const consultationSection = document.querySelector('.consultation-section');
    if (consultationSection) {
        consultationSection.parentNode.insertBefore(testimonialSection, consultationSection);
        
        // Add slider functionality
        let currentSlide = 0;
        const slides = testimonialSection.querySelectorAll('.testimonial-slide');
        const dots = testimonialSection.querySelectorAll('.dot');
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
        
        // Auto-slide every 5 seconds
        setInterval(() => {
            currentSlide = (currentSlide + 1) % testimonials.length;
            showSlide(currentSlide);
        }, 5000);
    }
}

// Gallery modal for viewing images
function initGalleryModal() {
    const galleryItems = document.querySelectorAll('.gallery-item, .result-item, .showcase-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const modalContent = this.innerHTML;
            showImageModal(modalContent);
        });
        
        // Add click indicator
        item.style.cursor = 'pointer';
        item.title = 'Click to view';
    });
}

function showImageModal(content) {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div class="image-modal-overlay">
            <div class="image-modal-content">
                <span class="image-modal-close">&times;</span>
                ${content}
            </div>
        </div>
        <style>
            .image-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            .image-modal-content {
                position: relative;
                max-width: 80%;
                max-height: 80%;
                animation: zoomIn 0.3s ease;
            }
            .image-modal-close {
                position: absolute;
                top: -40px;
                right: 0;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                z-index: 10001;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes zoomIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        </style>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.image-modal-close');
    const overlay = modal.querySelector('.image-modal-overlay');
    
    function closeModal() {
        modal.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeModal();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Add ripple effect CSS
const rippleCSS = `
    <style>
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        button {
            position: relative;
            overflow: hidden;
        }
    </style>
`;

if (!document.getElementById('rippleStyles')) {
    const styleElement = document.createElement('div');
    styleElement.id = 'rippleStyles';
    styleElement.innerHTML = rippleCSS;
    document.head.appendChild(styleElement);
}

// Utility function to add loading animation
function addLoadingAnimation() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.innerHTML = `
        <div class="loading-overlay">
            <div class="loading-spinner">
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
            </div>
            <p>Loading...</p>
        </div>
        <style>
            .loading-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(255, 255, 255, 0.9);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            }
            .loading-spinner {
                position: relative;
                width: 80px;
                height: 80px;
            }
            .spinner-ring {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border: 4px solid transparent;
                border-top: 4px solid #ff7800;
                border-radius: 50%;
                animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
            }
            .spinner-ring:nth-child(1) { animation-delay: -0.45s; }
            .spinner-ring:nth-child(2) { animation-delay: -0.3s; }
            .spinner-ring:nth-child(3) { animation-delay: -0.15s; }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Remove loading overlay after 2 seconds
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.remove();
        }, 300);
    }, 2000);
}

// Show loading animation on page load
window.addEventListener('load', function() {
    // Page loaded, hide any loading animations
    const loadingElements = document.querySelectorAll('.loading-overlay');
    loadingElements.forEach(element => {
        element.style.opacity = '0';
        setTimeout(() => {
            element.remove();
        }, 300);
    });
});

// Console message for developers
console.log('%c Beauty Clinic Website ✨', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%c Developed with classical design principles and modern interactivity', 'color: #2c1810; font-size: 12px;');
        
    

          
          
        document.addEventListener('DOMContentLoaded', function() {
           
       // About-section

                 // Simple animation on load
        document.addEventListener('DOMContentLoaded', function() {
            const elements = document.querySelectorAll('.content-side, .image-side');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationPlayState = 'running';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            elements.forEach(element => {
                observer.observe(element);
            });
        });



        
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
