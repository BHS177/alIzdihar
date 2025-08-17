// Loading screen functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if this is a page refresh (not navigation)
    const isPageRefresh = performance.navigation.type === 1 || 
                         (performance.getEntriesByType('navigation')[0] && 
                          performance.getEntriesByType('navigation')[0].type === 'reload');
    
    // Only show loading screen on page refresh
    if (isPageRefresh) {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            // Hide loading screen after 2.5 seconds
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.visibility = 'hidden';
            }, 2500);
        }
    } else {
        // Hide loading screen immediately if not a refresh
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }

    // Initialize homepage enhancements
    initializeHomepageEnhancements();
    
    // Initialize testimonials carousel
    initializeTestimonialsCarousel();
    
    // Initialize testimonials fade visibility
    initializeTestimonialsFadeVisibility();
    
    // Initialize mobile menu functionality
    initializeMobileMenu();

    // Language switching functionality
    initializeLanguageSwitching();
    
    // Debug: Check statistics elements on page load
    setTimeout(() => {
        const statNumbers = document.querySelectorAll('.stat-number');
        console.log('Statistics elements found on page load:', statNumbers.length);
        statNumbers.forEach((stat, index) => {
            const countAttr = stat.getAttribute('data-count');
            const count = parseInt(countAttr);
            console.log(`Stat ${index + 1}:`, stat, `data-count: "${countAttr}", parsed: ${count}`);
        });
    }, 1000);
});

// Homepage enhancements
function initializeHomepageEnhancements() {
    // Initialize statistics counter animation
    initializeStatisticsCounter();
    
    // Initialize scroll-triggered animations
    initializeScrollAnimations();
    
    // Initialize CTA button functionality
    initializeCTAButtons();
}

// Statistics counter animation
function initializeStatisticsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length === 0) {
        console.log('No statistics elements found');
        return;
    }
    
    console.log(`Found ${statNumbers.length} statistics elements`);
    
    // Simple approach: trigger all statistics after a short delay
    setTimeout(() => {
        console.log('Triggering all statistics...');
        statNumbers.forEach(stat => {
            const countAttr = stat.getAttribute('data-count');
            const count = parseInt(countAttr);
            
            console.log(`Processing stat:`, stat, `count: ${count}`);
            
            if (!isNaN(count) && count > 0) {
                console.log(`Starting animation for:`, stat, `target: ${count}`);
                animateCounter(stat, count);
            } else {
                console.error(`Invalid count for stat:`, stat, `count: ${count}`);
            }
        });
    }, 800);
    
    // Also trigger immediately if page is already loaded
    if (document.readyState === 'complete') {
        console.log('Page already loaded, triggering statistics immediately...');
        statNumbers.forEach(stat => {
            const countAttr = stat.getAttribute('data-count');
            const count = parseInt(countAttr);
            
            if (!isNaN(count) && count > 0) {
                console.log(`Immediate animation for:`, stat, `target: ${count}`);
                animateCounter(stat, count);
            }
        });
    }
}

function animateCounter(element, target) {
    // Validate target value
    if (!target || isNaN(target) || target <= 0) {
        console.error('Invalid target value for counter:', target);
        element.textContent = '0';
        return;
    }
    
    console.log(`Starting counter animation for element:`, element, `target: ${target}`);
    
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
            console.log(`Counter animation completed for element:`, element, `final value: ${target}`);
        }
        element.textContent = Math.floor(current);
    }, stepTime);
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.highlight-card, .service-card, .testimonial-card');
    
    if (animatedElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// CTA button functionality
function initializeCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('DISCUTONS') || buttonText.includes('LET\'S DISCUSS')) {
                // Scroll to contact section or navigate to contact page
                window.location.href = 'contact.html';
            } else if (buttonText.includes('NOS PROJETS') || buttonText.includes('OUR PROJECTS')) {
                // Navigate to products page
                window.location.href = 'products.html';
            } else if (buttonText.includes('DÉMARRER') || buttonText.includes('START NOW')) {
                // Navigate to contact page
                window.location.href = 'contact.html';
            } else if (buttonText.includes('VOIR NOS PROJETS') || buttonText.includes('SEE OUR PROJECTS')) {
                // Navigate to products page
                window.location.href = 'products.html';
            }
        });
    });
} 

// Testimonials Carousel
function initializeTestimonialsCarousel() {
    const track = document.querySelector('.testimonials-track');
    if (!track) return;
    
    // Get all testimonials
    const testimonials = track.querySelectorAll('.testimonial-card');
    
    // Add smooth scrolling effect
    track.style.transition = 'transform 0.5s ease';
    
    // Pause animation on hover
    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });
    
    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });
    
    // Add touch support for mobile
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        track.style.animationPlayState = 'paused';
    });
    
    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diff = startX - currentX;
        track.style.transform = `translateX(${-diff}px)`;
    });
    
    track.addEventListener('touchend', () => {
        isDragging = false;
        track.style.transform = '';
        track.style.animationPlayState = 'running';
    });
} 

// Testimonials Fade Visibility
function initializeTestimonialsFadeVisibility() {
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (!testimonialsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class when testimonials section is visible
                entry.target.classList.add('in-view');
            } else {
                // Remove class when testimonials section is not visible
                entry.target.classList.remove('in-view');
            }
        });
    }, { 
        threshold: 0.3, // Trigger when 30% of section is visible
        rootMargin: '-50px 0px' // Start showing fades slightly before section comes into view
    });
    
    observer.observe(testimonialsSection);
} 

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuDrawer = document.querySelector('.mobile-menu-drawer');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileLangBtns = document.querySelectorAll('.mobile-lang-btn');
    
    console.log('Mobile menu elements found:', {
        toggle: !!mobileMenuToggle,
        drawer: !!mobileMenuDrawer,
        close: !!mobileMenuClose,
        navLinks: mobileNavLinks.length,
        langBtns: mobileLangBtns.length
    });
    
    if (!mobileMenuToggle || !mobileMenuDrawer) {
        console.log('Mobile menu elements missing, returning early');
        return;
    }
    
    let isMenuOpen = false;
    
    // Toggle menu function
    function toggleMenu() {
        console.log('Toggle menu called, current state:', isMenuOpen);
        console.log('Mobile menu drawer element:', mobileMenuDrawer);
        console.log('Mobile menu drawer classes:', mobileMenuDrawer.className);
        console.log('Mobile menu drawer style:', mobileMenuDrawer.style.cssText);
        
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            console.log('Opening menu...');
            openMenu();
        } else {
            console.log('Closing menu...');
            closeMenu();
        }
    }
    
    // Open menu function
    function openMenu() {
        console.log('Opening menu - adding active class');
        mobileMenuDrawer.classList.add('active');
        mobileMenuToggle.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        mobileMenuDrawer.setAttribute('aria-hidden', 'false');
        
        console.log('Menu drawer classes after opening:', mobileMenuDrawer.className);
        console.log('Menu drawer style after opening:', mobileMenuDrawer.style.cssText);
        
        // Body scroll lock
        document.body.style.overflow = 'hidden';
        
        // Focus management
        mobileMenuClose.focus();
        
        // Add event listeners for accessibility
        document.addEventListener('keydown', handleKeydown);
        mobileMenuDrawer.addEventListener('click', handleBackdropClick);
    }
    
    // Close menu function
    function closeMenu() {
        mobileMenuDrawer.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuDrawer.setAttribute('aria-hidden', 'true');
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Return focus to toggle button
        mobileMenuToggle.focus();
        
        // Remove event listeners
        document.removeEventListener('keydown', handleKeydown);
        mobileMenuDrawer.removeEventListener('click', handleBackdropClick);
    }
    
    // Keyboard navigation
    function handleKeydown(event) {
        if (event.key === 'Escape') {
            closeMenu();
        }
        
        // Focus trap within menu
        if (event.key === 'Tab') {
            const focusableElements = mobileMenuDrawer.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (event.shiftKey) {
                if (document.activeElement === firstElement) {
                    event.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
    
    // Backdrop click handler
    function handleBackdropClick(event) {
        if (event.target === mobileMenuDrawer || event.target.classList.contains('mobile-menu-backdrop')) {
            closeMenu();
        }
    }
    
    // Event listeners
    mobileMenuToggle.addEventListener('click', (e) => {
        console.log('Mobile menu toggle clicked!', e);
        toggleMenu();
    });
    mobileMenuClose.addEventListener('click', closeMenu);
    
    // Mobile navigation links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Prevent multiple clicks during navigation
            if (link.classList.contains('navigating')) {
                return;
            }
            
            // Get the target URL
            const targetUrl = link.getAttribute('href');
            
            // Mark as navigating to prevent multiple clicks
            link.classList.add('navigating');
            link.style.pointerEvents = 'none';
            
            // Navigate immediately - no delay
            window.location.href = targetUrl;
        });
    });
    
    // Mobile language buttons are now handled by initializeLanguageSwitching()
    // No need to add event listeners here as they're already added
    
    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mobileMenuDrawer.style.transition = 'none';
        mobileMenuDrawer.querySelector('.mobile-menu-content').style.transition = 'none';
    }
} 

// Language Switching Functionality
function initializeLanguageSwitching() {
    console.log('Initializing language switching...');
    const languageOptions = document.querySelectorAll('.language-option');
    const mobileLangBtns = document.querySelectorAll('.mobile-lang-btn');
    console.log(`Found ${languageOptions.length} desktop language options and ${mobileLangBtns.length} mobile language buttons`);
    let currentLanguage = 'fr'; // Default language is French

    // Check if this is a page refresh (not navigation)
    const isPageRefresh = performance.navigation.type === 1 || 
                         (performance.getEntriesByType('navigation')[0] && 
                          performance.getEntriesByType('navigation')[0].type === 'reload');

    // Check if there's a saved language preference
    const savedLanguage = sessionStorage.getItem('selectedLanguage');
    
    // If it's a page refresh, reset to French (main language)
    // If it's navigation, use the saved language preference
    if (isPageRefresh) {
        // Reset to French on page refresh
        sessionStorage.removeItem('selectedLanguage');
        currentLanguage = 'fr';
    } else if (savedLanguage) {
        // Use saved language for navigation
        currentLanguage = savedLanguage;
        changeLanguage(savedLanguage);
    }

    // Function to change language
    function changeLanguage(lang) {
        currentLanguage = lang;
        
        // Save language preference to session storage
        sessionStorage.setItem('selectedLanguage', lang);
        
        // Update page title if it has data attributes
        const pageTitle = document.querySelector('title[data-fr][data-en]');
        if (pageTitle) {
            if (lang === 'fr') {
                pageTitle.textContent = pageTitle.getAttribute('data-fr');
            } else {
                pageTitle.textContent = pageTitle.getAttribute('data-en');
            }
        }
        
        // Update all elements with data attributes
                        const elements = document.querySelectorAll('[data-fr][data-en]');
                console.log(`Found ${elements.length} translatable elements`);
                elements.forEach(element => {
                    if (lang === 'fr') {
                        element.textContent = element.getAttribute('data-fr');
                    } else {
                        element.textContent = element.getAttribute('data-en');
                    }
                });
                
                // Special handling for testimonials to ensure they're all translated
                const testimonialTexts = document.querySelectorAll('.testimonial-text[data-fr][data-en]');
                const testimonialNames = document.querySelectorAll('.author-name[data-fr][data-en]');
                const testimonialLocations = document.querySelectorAll('.author-location[data-fr][data-en]');
                
                console.log(`Found ${testimonialTexts.length} testimonial texts, ${testimonialNames.length} names, ${testimonialLocations.length} locations`);
                
                // Update testimonial texts
                testimonialTexts.forEach(element => {
                    if (lang === 'fr') {
                        element.textContent = element.getAttribute('data-fr');
                    } else {
                        element.textContent = element.getAttribute('data-en');
                    }
                });
                
                // Update author names
                testimonialNames.forEach(element => {
                    if (lang === 'fr') {
                        element.textContent = element.getAttribute('data-fr');
                    } else {
                        element.textContent = element.getAttribute('data-en');
                    }
                });
                
                // Update author locations
                testimonialLocations.forEach(element => {
                    if (lang === 'fr') {
                        element.textContent = element.getAttribute('data-fr');
                    } else {
                        element.textContent = element.getAttribute('data-en');
                    }
                });

        // Update active language buttons (desktop)
        languageOptions.forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            }
        });

        // Update active language buttons (mobile)
        mobileLangBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });

        // Update language button text
        const languageBtn = document.querySelector('.language-btn');
        if (languageBtn) {
            if (lang === 'fr') {
                languageBtn.innerHTML = 'Languages ▼';
            } else {
                languageBtn.innerHTML = 'Languages ▼';
            }
        }
    }

    // Add click event listeners to desktop language options
    languageOptions.forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            console.log('Desktop language option clicked:', lang);
            changeLanguage(lang);
        });
    });

    // Add click event listeners to mobile language buttons
    mobileLangBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            console.log('Mobile language button clicked:', lang);
            changeLanguage(lang);
        });
    });

    // Close dropdown when clicking outside (desktop)
    document.addEventListener('click', function(event) {
        const dropdown = document.querySelector('.language-dropdown');
        if (dropdown && !dropdown.contains(event.target)) {
            const options = dropdown.querySelector('.language-options');
            if (options) {
                options.style.opacity = '0';
                options.style.visibility = 'hidden';
                options.style.transform = 'translateY(-10px)';
            }
        }
    });

    // Toggle dropdown on button click (desktop)
    const languageBtn = document.querySelector('.language-btn');
    if (languageBtn) {
        languageBtn.addEventListener('click', function(event) {
            event.stopPropagation();
            const options = this.parentElement.querySelector('.language-options');
            if (options) {
                const isVisible = options.style.opacity === '1';
                
                if (isVisible) {
                    options.style.opacity = '0';
                    options.style.visibility = 'hidden';
                    options.style.transform = 'translateY(-10px)';
                } else {
                    options.style.opacity = '1';
                    options.style.visibility = 'visible';
                    options.style.transform = 'translateY(0)';
                }
            }
        });
    }
} 