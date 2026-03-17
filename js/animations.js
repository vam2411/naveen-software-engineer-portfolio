// 🔥 OPTIMIZED GSAP - Fixed Responsive Loading Bug
document.addEventListener('DOMContentLoaded', function() {
    
    // Wait for images to load before animations
    let imagesLoaded = 0;
    const totalImages = document.querySelectorAll('img').length;
    
    function imageLoaded() {
        imagesLoaded++;
        if (imagesLoaded >= totalImages) {
            initAnimations();
        }
    }
    
    // Check for loaded images
    document.querySelectorAll('img').forEach(img => {
        if (img.complete) {
            imageLoaded();
        } else {
            img.addEventListener('load', imageLoaded);
            img.addEventListener('error', imageLoaded); // Handle broken images
        }
    });
    
    // If no images, start immediately
    if (totalImages === 0) {
        initAnimations();
    }
    
    function initAnimations() {
        // Refresh ScrollTrigger after layout settles
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
        
        // Register plugins
        gsap.registerPlugin(ScrollTrigger, TextPlugin);
        
        // Page load animations
        gsap.from('body', {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        });
        
        // Navbar animation
        gsap.from('.navbar', {
            y: -100,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out'
        });
        
        // Hero staggered animation
        gsap.from('.hero-greeting', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: 0.4,
            ease: 'power3.out'
        });
        gsap.from('.hero-name', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: 0.5,
            ease: 'power3.out'
        });
        gsap.from('.hero-description', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: 0.6,
            ease: 'power3.out'
        });
        gsap.from('.hero-buttons .btn', {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            delay: 0.7,
            ease: 'power3.out'
        });
        
        // Scroll-based animations (Batched & Optimized)
        ScrollTrigger.batch('.section-header h2, .section-header p', {
            onEnter: batch => {
                gsap.from(batch, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out'
                });
            },
            start: 'top 80%'
        });
        
        // About section
        gsap.from('.about-text > *', {
            x: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.about',
                start: 'top 80%'
            }
        });
        gsap.from('.about-image img', {
            scale: 0.9,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.about-image',
                start: 'top 80%'
            }
        });
        
        // Timeline items (Fixed responsive)
        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            gsap.from(item.querySelector('.timeline-content'), {
                x: i % 2 === 0 ? -50 : 50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
        
        // Projects
        gsap.utils.toArray('.project-card').forEach((card, i) => {
            gsap.from(card, {
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.15,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%'
                }
            });
        });
        
        // Skills progress bars
        gsap.utils.toArray('.skill-progress').forEach(bar => {
            const width = bar.getAttribute('data-progress');
            gsap.fromTo(bar, 
                { width: 0 }, 
                {
                    width: width + '%',
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: bar.parentElement.parentElement.parentElement,
                        start: 'top 85%'
                    }
                }
            );
        });
        
        // Certifications
        gsap.utils.toArray('.cert-card').forEach((card, i) => {
            gsap.from(card, {
                y: 50,
                rotation: 5,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%'
                }
            });
        });
        
        // Simple hover effects (Performance optimized)
        document.querySelectorAll('.btn, .project-card, .skill-item, .tech-item').forEach(el => {
            el.addEventListener('mouseenter', () => gsap.to(el, { scale: 1.05, y: -5, duration: 0.3 }));
            el.addEventListener('mouseleave', () => gsap.to(el, { scale: 1, y: 0, duration: 0.3 }));
        });
        
        // Navbar scroll effect
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            if (scroll > lastScroll && scroll > 100) {
                gsap.to('.navbar', { y: -100, duration: 0.3 });
            } else {
                gsap.to('.navbar', { y: 0, duration: 0.3 });
            }
            lastScroll = scroll <= 0 ? 0 : scroll;
        });
    }
    
    // Handle responsive refresh
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 250);
    });
    
    // Typing effect for hero subtitle
    const texts = ['Full Stack Developer', 'Java Spring Boot Expert', 'AI/DS Specialist'];
    let charIndex = 0;
    let textIndex = 0;
    const typingElement = document.querySelector('.typing-text');
    
    function typeWriter() {
        if (charIndex < texts[textIndex].length) {
            typingElement.textContent += texts[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 100);
        } else {
            setTimeout(() => {
                if (textIndex < texts.length - 1) {
                    textIndex++;
                    charIndex = 0;
                    typingElement.textContent = '';
                    typeWriter();
                }
            }, 2000);
        }
    }
    
    // Start typing after hero loads
    setTimeout(typeWriter, 1500);
});
