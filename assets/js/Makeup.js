  // Mobile menu toggle functionality
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const body = document.body;

        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            body.classList.toggle('no-scroll');
        });

        // Close mobile menu when clicking on a link
        const mobileLinks = document.querySelectorAll('.mobile-nav-menu a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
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

        // Product Filtering
        const filterButtons = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter products
                productCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.classList.add('hidden');
                        }, 300);
                    }
                });
            });
        });

     // Shopping Cart System
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('glowixCart')) || [];
        this.updateCartUI();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({...product, quantity: 1});
        }
        
        this.saveCart();
        this.updateCartUI();
        this.showCartAnimation();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartUI();
    }

    saveCart() {
        localStorage.setItem('glowixCart', JSON.stringify(this.items));
    }

    updateCartUI() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.getTotalItems();
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'block' : 'none';
        }
    }

    showCartAnimation() {
        // Create floating cart animation
        const cartIcon = document.querySelector('.floating-icon.cart');
        if (cartIcon) {
            cartIcon.style.transform = 'scale(1.2)';
            cartIcon.style.backgroundColor = '#E67E22';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
                cartIcon.style.backgroundColor = '#4A2C20';
            }, 300);
        }
    }
}

// Initialize cart
const cart = new ShoppingCart();

document.addEventListener('DOMContentLoaded', function() {
    
    // Product Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    // Quick View Modal
    const quickViewButtons = document.querySelectorAll('.btn-quick-view');
    const modal = document.getElementById('quickViewModal');
    const modalClose = document.querySelector('.modal-close');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productImage = productCard.querySelector('.product-image img').src;
            const productTitle = productCard.querySelector('h3').textContent;
            const productDescription = productCard.querySelector('p').textContent;
            const productCategory = productCard.querySelector('.product-category').textContent;
            const productRating = productCard.querySelector('.product-rating').innerHTML;
            const productPrice = productCard.querySelector('.product-price').innerHTML;
            
            // Update modal content
            document.getElementById('modalProductImage').src = productImage;
            document.getElementById('modalProductTitle').textContent = productTitle;
            document.getElementById('modalProductDescription').textContent = productDescription;
            document.getElementById('modalProductCategory').textContent = productCategory;
            document.getElementById('modalProductRating').innerHTML = productRating;
            document.getElementById('modalProductPrice').innerHTML = productPrice;
            
            // Show modal
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Add to Cart Functionality
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            const productCategory = productCard.querySelector('.product-category').textContent;
            
            // Extract numeric price
            const price = parseFloat(productPrice.replace('$', ''));
            
            // Create product object
            const product = {
                id: productTitle.toLowerCase().replace(/\s+/g, '-'),
                title: productTitle,
                price: price,
                image: productImage,
                category: productCategory
            };
            
            // Add to cart
            cart.addItem(product);
            
            // Add to cart animation
            this.style.transform = 'scale(0.95)';
            this.style.backgroundColor = '#27ae60';
            this.textContent = 'Added!';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.backgroundColor = '#E67E22';
                this.textContent = 'Add to Cart';
            }, 1000);
            
            showNotification(`${productTitle} added to cart! Price: ${productPrice}`, 'success');
        });
    });
    
    // Buy Now Functionality
    const buyNowButtons = document.querySelectorAll('.btn-buy-now');
    
    buyNowButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card') || this.closest('.modal-info');
            const productTitle = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent;
            
            showNotification(`Redirecting to checkout for ${productTitle} (${productPrice})`, 'success');
        });
    });
    
    // Load More Products
    const loadMoreButton = document.querySelector('.btn-load-more');
    
    if (loadMoreButton) {
        loadMoreButton.addEventListener('click', function() {
            // Simulate loading more products
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Load More Products';
                this.disabled = false;
                showNotification('More skincare products loaded!', 'success');
            }, 1500);
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-form input');
    const subscribeButton = document.querySelector('.btn-subscribe');
    
    if (newsletterForm) {
        subscribeButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = newsletterInput.value.trim();
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate subscription
            this.innerHTML = '<span>Subscribing...</span>';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<span>Subscribed!</span><span class="btn-arrow">✓</span>';
                newsletterInput.value = '';
                
                setTimeout(() => {
                    this.innerHTML = '<span>Subscribe</span><span class="btn-arrow">→</span>';
                    this.disabled = false;
                }, 2000);
                
                showNotification('Successfully subscribed to skincare updates!', 'success');
            }, 1500);
        });
        
        newsletterInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeButton.click();
            }
        });
    }
    
    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Mobile Menu Toggle
    function createMobileMenu() {
        const header = document.querySelector('.header');
        const nav = document.querySelector('.nav');
        
        // Create mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '☰';
        mobileMenuBtn.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 24px;
            color: #4A2C20;
            cursor: pointer;
            padding: 10px;
        `;
        
        header.querySelector('.header-content').appendChild(mobileMenuBtn);
        
        // Mobile menu styles
        const mobileMenuStyles = document.createElement('style');
        mobileMenuStyles.textContent = `
            @media (max-width: 768px) {
                .mobile-menu-btn {
                    display: block !important;
                }
                
                .nav {
                    display: none;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background-color: #F8F5F0;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    padding: 20px;
                }
                
                .nav.active {
                    display: block;
                }
                
                .nav-menu {
                    flex-direction: column;
                    gap: 15px;
                }
                
                .header-contact {
                    flex-direction: column;
                    gap: 15px;
                    margin-top: 20px;
                }
            }
        `;
        document.head.appendChild(mobileMenuStyles);
        
        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        nav.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                nav.classList.remove('active');
            }
        });
    }
    
    createMobileMenu();
    
    // Cart Modal Functionality
    const cartIcon = document.querySelector('.floating-icon.cart');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            showCartModal();
        });
    }
    
    // Show Cart Modal
    function showCartModal() {
        const cartItems = cart.items;
        
        if (cartItems.length === 0) {
            showNotification('Your cart is empty!', 'info');
            return;
        }
        
        // Create cart modal
        const cartModal = document.createElement('div');
        cartModal.className = 'cart-modal';
        cartModal.innerHTML = `
            <div class="cart-modal-content">
                <div class="cart-modal-header">
                    <h3>Shopping Cart (${cart.getTotalItems()} items)</h3>
                    <span class="cart-modal-close">&times;</span>
                </div>
                <div class="cart-modal-body">
                    ${cartItems.map(item => `
                        <div class="cart-item" data-id="${item.id}">
                            <img src="${item.image}" alt="${item.title}">
                            <div class="cart-item-info">
                                <h4>${item.title}</h4>
                                <p>$${item.price.toFixed(2)} each</p>
                                <div class="cart-item-controls">
                                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                    <span class="quantity">${item.quantity}</span>
                                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                                </div>
                            </div>
                            <div class="cart-item-total">
                                $${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-modal-footer">
                    <div class="cart-total">
                        <strong>Total: $${cart.getTotalPrice().toFixed(2)}</strong>
                    </div>
                    <div class="cart-actions">
                        <button class="btn-clear-cart">Clear Cart</button>
                        <button class="btn-checkout">Checkout</button>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles
        cartModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        `;
        
        document.body.appendChild(cartModal);
        document.body.style.overflow = 'hidden';
        
        // Add cart modal styles
        const cartStyles = document.createElement('style');
        cartStyles.textContent = `
            .cart-modal-content {
                background: white;
                border-radius: 20px;
                width: 90%;
                max-width: 600px;
                max-height: 80vh;
                overflow: hidden;
                animation: slideInUp 0.3s ease-out;
            }
            
            .cart-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                border-bottom: 1px solid #eee;
                background: #F8F5F0;
            }
            
            .cart-modal-header h3 {
                color: #4A2C20;
                margin: 0;
            }
            
            .cart-modal-close {
                font-size: 24px;
                cursor: pointer;
                color: #4A2C20;
            }
            
            .cart-modal-body {
                max-height: 400px;
                overflow-y: auto;
                padding: 20px;
            }
            
            .cart-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px 0;
                border-bottom: 1px solid #eee;
            }
            
            .cart-item img {
                width: 60px;
                height: 60px;
                object-fit: cover;
                border-radius: 10px;
            }
            
            .cart-item-info {
                flex: 1;
            }
            
            .cart-item-info h4 {
                color: #4A2C20;
                margin: 0 0 5px 0;
                font-size: 16px;
            }
            
            .cart-item-info p {
                color: #666;
                margin: 0 0 10px 0;
                font-size: 14px;
            }
            
            .cart-item-controls {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .quantity-btn {
                background: #E67E22;
                color: white;
                border: none;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                cursor: pointer;
                font-weight: bold;
            }
            
            .quantity-btn:hover {
                background: #D35400;
            }
            
            .quantity {
                font-weight: bold;
                color: #4A2C20;
                min-width: 20px;
                text-align: center;
            }
            
            .remove-btn {
                background: #e74c3c;
                color: white;
                border: none;
                padding: 5px 10px;
                border-radius: 15px;
                cursor: pointer;
                font-size: 12px;
            }
            
            .remove-btn:hover {
                background: #c0392b;
            }
            
            .cart-item-total {
                font-weight: bold;
                color: #4A2C20;
                font-size: 16px;
            }
            
            .cart-modal-footer {
                padding: 20px;
                border-top: 1px solid #eee;
                background: #F8F5F0;
            }
            
            .cart-total {
                text-align: center;
                margin-bottom: 15px;
                font-size: 18px;
                color: #4A2C20;
            }
            
            .cart-actions {
                display: flex;
                gap: 10px;
            }
            
            .btn-clear-cart {
                background: #95a5a6;
                color: white;
                border: none;
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                flex: 1;
            }
            
            .btn-checkout {
                background: #E67E22;
                color: white;
                border: none;
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                flex: 1;
            }
            
            .btn-checkout:hover {
                background: #D35400;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideInUp {
                from { transform: translateY(50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
            }
            
            @keyframes slideOutRight {
                from { transform: translateX(0); }
                to { transform: translateX(100%); }
            }
        `;
        document.head.appendChild(cartStyles);
        
        // Event listeners for cart modal
        cartModal.querySelector('.cart-modal-close').addEventListener('click', () => {
            cartModal.remove();
            document.body.style.overflow = 'auto';
        });
        
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.remove();
                document.body.style.overflow = 'auto';
            }
        });
        
        // Quantity controls
        cartModal.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                const currentQuantity = cart.items.find(item => item.id === productId).quantity;
                
                if (this.classList.contains('plus')) {
                    cart.updateQuantity(productId, currentQuantity + 1);
                } else if (this.classList.contains('minus')) {
                    cart.updateQuantity(productId, currentQuantity - 1);
                }
                
                // Refresh modal
                cartModal.remove();
                showCartModal();
            });
        });
        
        // Remove buttons
        cartModal.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                cart.removeItem(productId);
                
                // Refresh modal
                cartModal.remove();
                if (cart.items.length > 0) {
                    showCartModal();
                } else {
                    document.body.style.overflow = 'auto';
                    showNotification('Cart is now empty!', 'info');
                }
            });
        });
        
        // Clear cart button
        cartModal.querySelector('.btn-clear-cart').addEventListener('click', () => {
            cart.clearCart();
            cartModal.remove();
            document.body.style.overflow = 'auto';
            showNotification('Cart cleared!', 'info');
        });
        
        // Checkout button
        cartModal.querySelector('.btn-checkout').addEventListener('click', () => {
            const total = cart.getTotalPrice();
            const itemCount = cart.getTotalItems();
            showNotification(`Redirecting to checkout for ${itemCount} skincare items (Total: $${total.toFixed(2)})`, 'success');
            cartModal.remove();
            document.body.style.overflow = 'auto';
        });
    }
    
    // Initialize everything
    console.log('Glowix Skincare Page loaded successfully!');
});

