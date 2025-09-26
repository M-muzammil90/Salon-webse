// ===== SERVICES PAGE JAVASCRIPT =====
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
    
    // ===== TAB FUNCTIONALITY =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // ===== MOBILE NAVIGATION =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // ===== STICKY HEADER =====
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
    
    // ===== SMOOTH SCROLLING =====
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== SCROLL TO TOP BUTTON =====
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('active');
            } else {
                scrollToTopBtn.classList.remove('active');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== ANIMATE ON SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe service cards and other animated elements
    const animatedElements = document.querySelectorAll('.service-card, .featured-card, .package-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // ===== SERVICE BOOKING FUNCTIONALITY =====
    const bookingButtons = document.querySelectorAll('.service-btn, .package-btn, a[href="#book"]');
    
    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get service details
            const serviceCard = button.closest('.service-card') || button.closest('.featured-card') || button.closest('.package-card');
            let serviceName = 'Service';
            let servicePrice = '';
            
            if (serviceCard) {
                const titleElement = serviceCard.querySelector('h3, h4');
                const priceElement = serviceCard.querySelector('.price, .sale-price');
                
                if (titleElement) {
                    serviceName = titleElement.textContent;
                }
                if (priceElement) {
                    servicePrice = priceElement.textContent;
                }
            }
            
            // Show booking modal or redirect to booking form
            showBookingModal(serviceName, servicePrice);
        });
    });
    
    // ===== BOOKING MODAL FUNCTIONALITY =====
    function showBookingModal(serviceName, servicePrice) {
        // Create modal if it doesn't exist
        let modal = document.getElementById('bookingModal');
        
        if (!modal) {
            modal = createBookingModal();
            document.body.appendChild(modal);
        }
        
        // Update modal content
        const modalServiceName = modal.querySelector('.modal-service-name');
        const modalServicePrice = modal.querySelector('.modal-service-price');
        
        if (modalServiceName) modalServiceName.textContent = serviceName;
        if (modalServicePrice) modalServicePrice.textContent = servicePrice;
        
        // Show modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Animate modal
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    function createBookingModal() {
        const modal = document.createElement('div');
        modal.id = 'bookingModal';
        modal.className = 'booking-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-header">
                    <h3>Book Appointment</h3>
                    <p>Service: <span class="modal-service-name"></span></p>
                    <p>Price: <span class="modal-service-price"></span></p>
                </div>
                <form class="booking-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="clientName">Full Name *</label>
                            <input type="text" id="clientName" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="clientEmail">Email *</label>
                            <input type="email" id="clientEmail" name="email" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="clientPhone">Phone Number *</label>
                            <input type="tel" id="clientPhone" name="phone" required>
                        </div>
                        <div class="form-group">
                            <label for="appointmentDate">Preferred Date *</label>
                            <input type="date" id="appointmentDate" name="date" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="appointmentTime">Preferred Time *</label>
                            <select id="appointmentTime" name="time" required>
                                <option value="">Select Time</option>
                                <option value="09:00">9:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="13:00">1:00 PM</option>
                                <option value="14:00">2:00 PM</option>
                                <option value="15:00">3:00 PM</option>
                                <option value="16:00">4:00 PM</option>
                                <option value="17:00">5:00 PM</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="specialist">Preferred Specialist</label>
                            <select id="specialist" name="specialist">
                                <option value="">Any Available</option>
                                <option value="sarah">Sarah Johnson</option>
                                <option value="emily">Emily Davis</option>
                                <option value="jessica">Jessica Wilson</option>
                                <option value="amanda">Amanda Brown</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="specialRequests">Special Requests</label>
                        <textarea id="specialRequests" name="requests" rows="3" placeholder="Any special requirements or allergies..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-cancel">Cancel</button>
                        <button type="submit" class="btn-confirm">Confirm Booking</button>
                    </div>
                </form>
            </div>
        `;
        
        // Add modal styles
        const modalStyles = `
            <style>
                .booking-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    display: none;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .booking-modal.active {
                    opacity: 1;
                }
                
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    backdrop-filter: blur(5px);
                }
                
                .modal-content {
                    position: relative;
                    background: white;
                    border-radius: 20px;
                    padding: 2rem;
                    max-width: 600px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    transform: translateY(50px);
                    transition: transform 0.3s ease;
                }
                
                .booking-modal.active .modal-content {
                    transform: translateY(0);
                }
                
                .modal-close {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 2rem;
                    color: #999;
                    cursor: pointer;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                
                .modal-close:hover {
                    background: #f0f0f0;
                    color: #333;
                }
                
                .modal-header {
                    margin-bottom: 2rem;
                    text-align: center;
                }
                
                .modal-header h3 {
                    font-size: 1.8rem;
                    color: var(--text-color);
                    margin-bottom: 1rem;
                    font-family: 'Playfair Display', serif;
                }
                
                .modal-header p {
                    color: var(--light-text);
                    margin-bottom: 0.5rem;
                }
                
                .modal-service-name {
                    color: var(--primary-color);
                    font-weight: 600;
                }
                
                .modal-service-price {
                    color: var(--primary-color);
                    font-weight: 700;
                }
                
                .booking-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                }
                
                .form-group {
                    display: flex;
                    flex-direction: column;
                }
                
                .form-group label {
                    color: var(--text-color);
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }
                
                .form-group input,
                .form-group select,
                .form-group textarea {
                    padding: 12px;
                    border: 2px solid #e0e0e0;
                    border-radius: 8px;
                    font-size: 1rem;
                    transition: border-color 0.3s ease;
                }
                
                .form-group input:focus,
                .form-group select:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: var(--primary-color);
                }
                
                .form-actions {
                    display: flex;
                    gap: 1rem;
                    justify-content: flex-end;
                    margin-top: 1rem;
                }
                
                .btn-cancel,
                .btn-confirm {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .btn-cancel {
                    background: #f0f0f0;
                    color: #666;
                }
                
                .btn-cancel:hover {
                    background: #e0e0e0;
                }
                
                .btn-confirm {
                    background: var(--gradient-primary);
                    color: white;
                }
                
                .btn-confirm:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(193, 119, 96, 0.4);
                }
                
                @media (max-width: 768px) {
                    .modal-content {
                        padding: 1.5rem;
                        width: 95%;
                    }
                    
                    .form-row {
                        grid-template-columns: 1fr;
                    }
                    
                    .form-actions {
                        flex-direction: column;
                    }
                    
                    .btn-cancel,
                    .btn-confirm {
                        width: 100%;
                    }
                }
            </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', modalStyles);
        
        // Add event listeners
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-overlay')) {
                closeModal();
            }
        });
        
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.btn-cancel').addEventListener('click', closeModal);
        
        modal.querySelector('.booking-form').addEventListener('submit', (e) => {
            e.preventDefault();
            handleBookingSubmission(e.target);
        });
        
        function closeModal() {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300);
        }
        
        function handleBookingSubmission(form) {
            const formData = new FormData(form);
            
            // Here you would typically send the data to your backend
            console.log('Booking Data:', Object.fromEntries(formData));
            
            // Show success message
            alert('Thank you! Your appointment has been booked. We will contact you shortly to confirm.');
            closeModal();
            
            // Reset form
            form.reset();
        }
        
        return modal;
    }
    
    // ===== PRICE ANIMATION =====
    const priceElements = document.querySelectorAll('.price, .sale-price');
    
    priceElements.forEach(price => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animatePrice(entry.target);
                }
            });
        });
        
        observer.observe(price);
    });
    
    function animatePrice(element) {
        const finalPrice = element.textContent.replace('$', '');
        const numericPrice = parseInt(finalPrice);
        
        if (!isNaN(numericPrice)) {
            let currentPrice = 0;
            const increment = numericPrice / 30;
            
            const timer = setInterval(() => {
                currentPrice += increment;
                element.textContent = '$' + Math.round(currentPrice);
                
                if (currentPrice >= numericPrice) {
                    element.textContent = '$' + numericPrice;
                    clearInterval(timer);
                }
            }, 50);
        }
    }
    
    // ===== FILTER SERVICES (OPTIONAL ENHANCEMENT) =====
    const searchInput = document.querySelector('.service-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const serviceCards = document.querySelectorAll('.service-card');
            
            serviceCards.forEach(card => {
                const serviceName = card.querySelector('h4').textContent.toLowerCase();
                const serviceDescription = card.querySelector('p').textContent.toLowerCase();
                
                if (serviceName.includes(searchTerm) || serviceDescription.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // ===== LOADING ANIMATION =====
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
});

// ===== UTILITY FUNCTIONS =====

// Format phone number as user types
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    let formatted = '';
    
    if (value.length > 0) {
        formatted = '(' + value.substring(0, 3);
    }
    if (value.length >= 4) {
        formatted += ') ' + value.substring(3, 6);
    }
    if (value.length >= 7) {
        formatted += '-' + value.substring(6, 10);
    }
    
    input.value = formatted;
}

// Set minimum date for appointment booking (today)
document.addEventListener('DOMContentLoaded', () => {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
});