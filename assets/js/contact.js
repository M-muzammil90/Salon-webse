// Glowix Contact Page JavaScript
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







document.addEventListener('DOMContentLoaded', function() {
    
    // Contact Form Validation and Submission
    const contactForm = document.querySelector('.form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const formInputs = contactForm.querySelectorAll('input[required], textarea');
            let isValid = true;
            
            // Clear previous error states
            formInputs.forEach(input => {
                input.style.borderColor = 'rgba(74, 44, 32, 0.2)';
            });
            
            // Validate required fields
            formInputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    input.style.borderColor = '#e74c3c';
                    isValid = false;
                }
            });
            
            // Validate email format
            const emailInput = contactForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value)) {
                    emailInput.style.borderColor = '#e74c3c';
                    isValid = false;
                }
            }
            
            // Validate phone format
            const phoneInput = contactForm.querySelector('input[type="tel"]');
            if (phoneInput && phoneInput.value) {
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!phoneRegex.test(phoneInput.value.replace(/\s/g, ''))) {
                    phoneInput.style.borderColor = '#e74c3c';
                    isValid = false;
                }
            }
            
            if (isValid) {
                // Show success message
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
            } else {
                showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
    }
    
    // Newsletter Signup
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Validate email format
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(email)) {
                    showNotification('Thank you for subscribing to our newsletter!', 'success');
                    emailInput.value = '';
                } else {
                    showNotification('Please enter a valid email address.', 'error');
                }
            } else {
                showNotification('Please enter your email address.', 'error');
            }
        });
    }
    
    // Contact Card Interactions
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        card.addEventListener('click', function() {
            const cardTitle = card.querySelector('h3').textContent;
            const cardContent = card.querySelector('p').textContent;
            showNotification(`${cardTitle}: ${cardContent}`, 'info');
        });
        
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
    
    // Button Click Handlers
    const appointmentButtons = document.querySelectorAll('.btn-appointment');
    
    appointmentButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Redirecting to appointment booking...', 'info');
            // Here you would typically redirect to appointment page
        });
    });
    
    // Map Actions
    const directionsBtn = document.querySelector('.btn-directions');
    const largerMapBtn = document.querySelector('.btn-larger-map');
    
    if (directionsBtn) {
        directionsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Opening directions to London Eye...', 'info');
        });
    }
    
    if (largerMapBtn) {
        largerMapBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Opening larger map view...', 'info');
        });
    }
    
    // Social Media Icons
    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const platform = icon.textContent;
            showNotification(`Opening ${platform} profile...`, 'info');
        });
    });
    
    // Floating Icons
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const iconType = icon.classList.contains('cart') ? 'Shopping Cart' : 'Document';
            showNotification(`Opening ${iconType}...`, 'info');
        });
    });
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form Input Animations
    const formInputs = document.querySelectorAll('.form input, .form textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Contact Cards Animation
    const animateContactCards = () => {
        contactCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);
        });
    };
    
    // Intersection Observer for Contact Cards Animation
    const contactInfoSection = document.querySelector('.contact-info-section');
    
    if (contactInfoSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateContactCards();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(contactInfoSection);
    }
    
    // Form Animation
    const animateForm = () => {
        const form = document.querySelector('.contact-form');
        if (form) {
            form.style.opacity = '0';
            form.style.transform = 'translateX(-30px)';
            form.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                form.style.opacity = '1';
                form.style.transform = 'translateX(0)';
            }, 200);
        }
    };
    
    // Intersection Observer for Form Animation
    const contactFormSection = document.querySelector('.contact-form-section');
    
    if (contactFormSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateForm();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(contactFormSection);
    }
    
    // Image Lazy Loading
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
    
    // Mobile Menu Toggle (if needed for responsive design)
    const createMobileMenu = () => {
        const header = document.querySelector('.header-content');
        const nav = document.querySelector('.nav-menu');
        
        if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '☰';
            toggle.style.cssText = `
                display: none;
                background: none;
                border: none;
                font-size: 24px;
                color: #4A2C20;
                cursor: pointer;
                padding: 10px;
            `;
            
            header.insertBefore(toggle, nav);
            
            toggle.addEventListener('click', () => {
                nav.classList.toggle('mobile-open');
            });
            
            // Show/hide toggle based on screen size
            const checkScreenSize = () => {
                if (window.innerWidth <= 768) {
                    toggle.style.display = 'block';
                    nav.style.cssText = `
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: white;
                        flex-direction: column;
                        padding: 20px;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                        display: none;
                    `;
                } else {
                    toggle.style.display = 'none';
                    nav.style.cssText = '';
                    nav.classList.remove('mobile-open');
                }
            };
            
            checkScreenSize();
            window.addEventListener('resize', checkScreenSize);
        }
    };
    
    createMobileMenu();
    
    // Initialize everything
    console.log('Glowix Contact Page loaded successfully!');
});

  document.getElementById("contactForm").addEventListener("submit", function (e) {
        e.preventDefault(); // form ko submit hone se roka
        let errors = [];
        
        let firstName = document.getElementById("firstName").value.trim();
        let lastName = document.getElementById("lastName").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let message = document.getElementById("message").value.trim();
        
        // Name validation
        if (firstName.length < 2) {
            errors.push("First name must be at least 2 characters.");
        }
        if (lastName.length < 2) {
            errors.push("Last name must be at least 2 characters.");
        }
        
        // Email validation (regex)
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) {
            errors.push("Enter a valid email address.");
        }
        
        // Phone validation (minimum 10 digits)
        let phonePattern = /^[0-9]{10,15}$/;
        if (!phonePattern.test(phone)) {
            errors.push("Enter a valid phone number (10–15 digits).");
        }
        
        // Message validation
        if (message.length < 10) {
            errors.push("Message must be at least 10 characters long.");
        }
        
        let errorBox = document.getElementById("formErrors");
        if (errors.length > 0) {
            errorBox.innerHTML = errors.join("<br>");
        } else {
            errorBox.innerHTML = "<span style='color: green;'>Form submitted successfully!</span>";
            // Yahan aap AJAX / backend code add kar sakte ho
            document.getElementById("contactForm").reset();
        }
    });