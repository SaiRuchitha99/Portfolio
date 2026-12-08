// Initialize Lucide icons
lucide.createIcons();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

let lastScroll = 0;
const scrollThreshold = 50;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > scrollThreshold) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i[data-lucide="x"]');
    const menuIcon = mobileMenuBtn.querySelector('i[data-lucide="menu"]');
    
    if (mobileMenu.classList.contains('active')) {
        if (menuIcon) menuIcon.setAttribute('data-lucide', 'x');
    } else {
        if (icon) icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
    
    // Focus management for accessibility
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.focus();
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const menuIcon = mobileMenuBtn.querySelector('i[data-lucide="x"]');
        if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
        
        // Return focus to menu button
        mobileMenuBtn.focus();
    });
});

// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.project-card, .skill-card, .timeline-content, h2').forEach(el => {
    observer.observe(el);
});

// Load images lazily (manual fallback)
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('fade-in');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => img.classList.add('fade-in'));
    }
});

// Work Experience animations
document.addEventListener("DOMContentLoaded", function () {
    const workObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.timeline-content').forEach(item => {
        workObserver.observe(item);
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        const menuIcon = mobileMenuBtn.querySelector('i[data-lucide="x"]');
        if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
        mobileMenuBtn.focus();
    }
});
