// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Scroll progress indicator
window.addEventListener('scroll', () => {
    const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.body.style.setProperty('--scroll-progress', `${scrolled}%`);
    
    // Update the pseudo-element width
    const progressBar = document.querySelector('body::before');
    document.documentElement.style.setProperty('--progress-width', `${scrolled}%`);
});

// Smooth scrolling for navigation links with improved performance
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Optimized navbar background change on scroll with throttling
let ticking = false;

function updateNavbar() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateNavbar);
        ticking = true;
    }
});

// Optimized active navigation link highlighting with throttling
let navTicking = false;

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120; // Adjusted offset
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Remove active class from all nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            // Add active class to current nav link
            navLink?.classList.add('active');
        }
    });
    navTicking = false;
}

window.addEventListener('scroll', () => {
    if (!navTicking) {
        requestAnimationFrame(updateActiveNav);
        navTicking = true;
    }
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for your message! I will get back to you soon.');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Typing animation for hero section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize creative typing animation when page loads
window.addEventListener('load', () => {
    const heroSubtitle = document.querySelector('.hero h2');
    const titles = ['Graphic Designer', 'Video Editor', 'Creative Professional', 'Visual Storyteller'];
    let currentIndex = 0;
    
    function typeTitle() {
        heroSubtitle.textContent = titles[currentIndex];
        currentIndex = (currentIndex + 1) % titles.length;
    }
    
    // Initial title
    typeTitle();
    
    // Change title every 3 seconds
    setInterval(typeTitle, 3000);
});

// Project filtering functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.6s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Project cards hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Image loading and error handling for project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectImages = document.querySelectorAll('.project-photo');
    
    projectImages.forEach(img => {
        // Ensure image shows when loaded
        img.addEventListener('load', () => {
            console.log('Project image loaded successfully:', img.src);
            img.style.display = 'block';
            // Hide fallback if it was showing
            const fallback = img.closest('.project-image').querySelector('.project-fallback');
            if (fallback) {
                fallback.classList.remove('show');
                fallback.style.display = 'none';
            }
        });
        
        img.addEventListener('error', (e) => {
            console.error('Failed to load image:', img.src);
            const fallback = img.closest('.project-image').querySelector('.project-fallback');
            if (fallback) {
                img.style.display = 'none';
                fallback.classList.add('show');
                fallback.style.display = 'flex';
                fallback.innerHTML = `
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #fbbf24; margin-bottom: 1rem;"></i>
                    <p style="color: white; text-align: center; margin: 0;">Image failed to load</p>
                    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-top: 0.5rem;">Check if '${img.src.split('/').pop()}' exists</p>
                `;
            }
        });
        
        // Check if image is already loaded (cached)
        if (img.complete) {
            if (img.naturalHeight > 0) {
                console.log('Image already loaded from cache:', img.src);
                img.style.display = 'block';
            } else {
                console.log('Image failed to load from cache:', img.src);
                img.dispatchEvent(new Event('error'));
            }
        }
    });
});

// Service cards animation
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
    card.style.animation = 'fadeInUp 0.8s ease forwards';
    
    // Add hover effects
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Video functionality for project cards
function toggleVideo(event) {
    event.preventDefault();
    const card = event.target.closest('.project-card');
    const video = card.querySelector('.project-video');
    const playIcon = event.target.closest('.btn-icon').querySelector('i');
    
    if (video && video.style.display !== 'none') {
        if (video.paused) {
            video.play().catch(e => {
                console.log('Video play failed:', e);
                showVideoError(card);
            });
            playIcon.className = 'fas fa-pause';
        } else {
            video.pause();
            playIcon.className = 'fas fa-play';
        }
    }
}

// Show video error fallback
function showVideoError(card) {
    const video = card.querySelector('.project-video');
    const fallback = card.querySelector('.video-fallback');
    
    if (video && fallback) {
        video.style.display = 'none';
        fallback.classList.add('show');
        fallback.innerHTML = `
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #fbbf24; margin-bottom: 1rem;"></i>
            <p style="color: white; text-align: center; margin: 0;">Video not found or failed to load</p>
            <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-top: 0.5rem;">Please check if 'Promotion 4.mp4' exists</p>
        `;
    }
}

// Auto-pause videos when scrolling away
function handleVideoVisibility() {
    const videos = document.querySelectorAll('.project-video');
    
    videos.forEach(video => {
        const rect = video.getBoundingClientRect();
        const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
        
        if (!isVisible && !video.paused) {
            video.pause();
            const playBtn = video.closest('.project-card').querySelector('.btn-icon i');
            if (playBtn) playBtn.className = 'fas fa-play';
        }
    });
}

window.addEventListener('scroll', handleVideoVisibility);

// Reset video controls when video ends
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('.project-video');
    
    videos.forEach(video => {
        // Test if video can load
        video.addEventListener('loadeddata', () => {
            console.log('Video loaded successfully');
        });
        
        video.addEventListener('ended', () => {
            const playBtn = video.closest('.project-card').querySelector('.btn-icon i');
            if (playBtn) playBtn.className = 'fas fa-play';
        });
        
        // Show fallback if video fails to load
        video.addEventListener('error', (e) => {
            console.log('Video error:', e);
            const card = video.closest('.project-card');
            showVideoError(card);
        });
        
        // Check if video source exists
        video.addEventListener('loadstart', () => {
            // If video doesn't load within 5 seconds, show error
            setTimeout(() => {
                if (video.networkState === video.NETWORK_NO_SOURCE || 
                    video.readyState === video.HAVE_NOTHING) {
                    const card = video.closest('.project-card');
                    showVideoError(card);
                }
            }, 5000);
        });
    });
});

// Optimized parallax effect with throttling
let parallaxTicking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.3; // Reduced parallax intensity for smoother effect
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${rate}px)`;
    }
    parallaxTicking = false;
}

window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
        requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading state
const style = document.createElement('style');
style.textContent = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #667eea;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: 'Loading...';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: white;
        font-size: 1.5rem;
        z-index: 10000;
    }
    
    .nav-link.active {
        color: #6366f1;
        position: relative;
    }
    
    .nav-link.active::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 100%;
        height: 2px;
        background: #6366f1;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(style);