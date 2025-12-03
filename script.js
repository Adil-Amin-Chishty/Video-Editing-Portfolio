// ============================================
// IMAGE AND VIDEO LOADING
// ============================================
// Check if image loads correctly
const aboutImage = document.querySelector('.image-placeholder img');
if (aboutImage) {
    aboutImage.onerror = function() {
        console.error('Image failed to load:', this.src);
        this.style.display = 'none';
    };
    aboutImage.onload = function() {
        console.log('Image loaded successfully:', this.src);
    };
}

// Check if video loads correctly
const portfolioVideo = document.querySelector('.portfolio-video');
if (portfolioVideo) {
    portfolioVideo.onerror = function() {
        console.error('Video failed to load:', this.src);
        this.style.border = '2px solid red';
    };
    portfolioVideo.onloadeddata = function() {
        console.log('Video loaded successfully:', this.src);
    };
}

// ============================================
// NAVIGATION
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .sample-card, .service-card, .skill-category, .stat-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ============================================
// SKILL BARS ANIMATION
// ============================================
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
    skillObserver.observe(category);
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    statsObserver.observe(aboutStats);
}

// ============================================
// VIDEO PLAYER FUNCTIONALITY
// ============================================
// Portfolio sample videos - click to play
const sampleCards = document.querySelectorAll('.sample-card');

sampleCards.forEach(card => {
    const video = card.querySelector('.sample-video');
    const playBtn = card.querySelector('.video-play-btn');
    const thumbnail = card.querySelector('.sample-thumbnail');
    const volumeBtn = card.querySelector('.volume-btn');
    const volumeOnIcon = card.querySelector('.volume-on');
    const volumeOffIcon = card.querySelector('.volume-off');
    
    if (video) {
        // Click on thumbnail or play button to play video
        const playVideo = () => {
            video.play();
            card.classList.add('playing');
        };
        
        if (playBtn) {
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                playVideo();
            });
        }
        
        if (thumbnail) {
            thumbnail.addEventListener('click', (e) => {
                if (e.target !== playBtn && e.target !== volumeBtn && !volumeBtn.contains(e.target)) {
                    playVideo();
                }
            });
        }
        
        // Volume button functionality
        if (volumeBtn) {
            volumeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (video.muted) {
                    video.muted = false;
                    volumeOnIcon.style.display = 'block';
                    volumeOffIcon.style.display = 'none';
                } else {
                    video.muted = true;
                    volumeOnIcon.style.display = 'none';
                    volumeOffIcon.style.display = 'block';
                }
            });
        }
        
        // Update volume icon based on muted state
        video.addEventListener('volumechange', () => {
            if (video.muted) {
                if (volumeOnIcon) volumeOnIcon.style.display = 'none';
                if (volumeOffIcon) volumeOffIcon.style.display = 'block';
            } else {
                if (volumeOnIcon) volumeOnIcon.style.display = 'block';
                if (volumeOffIcon) volumeOffIcon.style.display = 'none';
            }
        });
        
        // Pause video when it ends and show overlay again
        video.addEventListener('ended', () => {
            video.pause();
            video.currentTime = 0;
            card.classList.remove('playing');
        });
        
        // Pause other videos when one starts playing
        video.addEventListener('play', () => {
            sampleCards.forEach(otherCard => {
                if (otherCard !== card) {
                    const otherVideo = otherCard.querySelector('.sample-video');
                    if (otherVideo) {
                        otherVideo.pause();
                        otherVideo.currentTime = 0;
                        otherCard.classList.remove('playing');
                    }
                }
            });
        });
        
        // Click on video to pause
        video.addEventListener('click', (e) => {
            e.stopPropagation();
            if (e.target !== volumeBtn && !volumeBtn.contains(e.target)) {
                if (video.paused) {
                    video.play();
                    card.classList.add('playing');
                } else {
                    video.pause();
                    card.classList.remove('playing');
                }
            }
        });
    }
});

// Main portfolio video play button
const mainPlayButton = document.querySelector('.play-button');
const mainPortfolioVideo = document.querySelector('.portfolio-video');

if (mainPlayButton && mainPortfolioVideo) {
    mainPlayButton.addEventListener('click', () => {
        if (mainPortfolioVideo.paused) {
            mainPortfolioVideo.play();
        } else {
            mainPortfolioVideo.pause();
        }
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    }
});

// ============================================
// CURSOR EFFECT (Optional Enhancement)
// ============================================
// Uncomment to add a custom cursor effect
/*
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .sample-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
    });
});
*/

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach((el, index) => {
            setTimeout(() => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                    el.classList.add('active');
                }
            }, index * 100);
        });
    }, 300);
});

// ============================================
// SAMPLE CARDS HOVER EFFECT
// ============================================
document.querySelectorAll('.sample-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// TYPING EFFECT FOR HERO (Optional)
// ============================================
// Uncomment to add a typing effect to hero title
/*
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 50);
}
*/

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
const handleScroll = throttle(() => {
    activateNavLink();
}, 100);

window.addEventListener('scroll', handleScroll);

