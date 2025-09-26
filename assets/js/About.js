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
