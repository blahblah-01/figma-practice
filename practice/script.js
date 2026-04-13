// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCreatures();
    initializeScrollAnimations();
    initializePotteryCards();
});

// Initialize creature animations with delays
function initializeCreatures() {
    const creatures = document.querySelectorAll('.frog, .goldfish, .dragonfly, .lily-pad, .pottery-vase, .water-ripple');

    creatures.forEach(creature => {
        const delay = creature.getAttribute('data-delay') || 0;
        creature.style.animationDelay = `${delay}s`;
    });
}

// Scroll-based animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe section headers
    const sectionHeaders = document.querySelectorAll('.section-header, .story-text, .cta-content');
    sectionHeaders.forEach(header => observer.observe(header));

    // Observe pottery cards
    const cards = document.querySelectorAll('.pottery-card');
    cards.forEach(card => observer.observe(card));

    // Observe story images
    const images = document.querySelectorAll('.story-image');
    images.forEach(image => observer.observe(image));
}

// Pottery card interactions
function initializePotteryCards() {
    const cards = document.querySelectorAll('.pottery-card');

    cards.forEach(card => {
        const ripple = card.querySelector('.ripple-effect');
        const creature = card.querySelector('.hover-creature');

        card.addEventListener('mouseenter', () => {
            // Trigger ripple effect
            if (ripple) {
                ripple.style.animation = 'none';
                setTimeout(() => {
                    ripple.style.animation = 'rippleOut 0.8s ease-out';
                }, 10);
            }
        });

        card.addEventListener('click', () => {
            console.log('Pottery card clicked:', card.querySelector('h3').textContent);
            // Add your click handler here
        });
    });
}

// Parallax effect for floating elements (optional enhancement)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Subtle parallax for organic shapes in hero
    const shapes = document.querySelectorAll('.organic-shape');
    shapes.forEach((shape, index) => {
        const speed = 0.3 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });

    // Parallax for some creatures (make them drift as you scroll)
    const floatingCreatures = document.querySelectorAll('.hero .goldfish, .hero .dragonfly');
    floatingCreatures.forEach((creature, index) => {
        const speed = 0.2 + (index * 0.05);
        const baseTransform = creature.classList.contains('flip') ? 'scaleX(-1)' : '';
        creature.style.transform = `${baseTransform} translateY(${scrolled * speed * -1}px)`;
    });
});

// Smooth scroll for navigation (if you add navigation links)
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

// Add random swimming path to goldfish (optional enhancement)
function addRandomSwimming() {
    const goldfish = document.querySelectorAll('.goldfish');

    goldfish.forEach((fish, index) => {
        setInterval(() => {
            const randomX = Math.random() * 30 - 15; // -15 to 15
            const randomY = Math.random() * 20 - 10; // -10 to 10
            const currentTransform = fish.style.transform || '';
            const flipTransform = fish.classList.contains('flip') ? 'scaleX(-1)' : '';

            fish.style.transition = 'transform 3s ease-in-out';
            fish.style.transform = `${flipTransform} translate(${randomX}px, ${randomY}px)`;
        }, 4000 + (index * 1000)); // Stagger the intervals
    });
}

// Add random dragonfly paths (optional enhancement)
function addRandomDragonflyPaths() {
    const dragonflies = document.querySelectorAll('.dragonfly');

    dragonflies.forEach((fly, index) => {
        setInterval(() => {
            const randomX = Math.random() * 50 - 25;
            const randomY = Math.random() * 40 - 20;
            const randomRotate = Math.random() * 20 - 10;

            fly.style.transition = 'transform 5s ease-in-out';
            fly.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
        }, 6000 + (index * 1500));
    });
}

// Uncomment to enable random movement
// addRandomSwimming();
// addRandomDragonflyPaths();

// Button click handlers
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        console.log('Button clicked:', button.textContent);
        // Add your button handlers here
    });
});

// Add animation classes for elements that appear on scroll
const style = document.createElement('style');
style.textContent = `
    .visible {
        animation-play-state: running !important;
    }
`;
document.head.appendChild(style);

// Log page load
console.log('🐸 Pond Life Pottery website loaded!');
console.log('🐟 Goldfish are swimming...');
console.log('🦋 Dragonflies are flying...');
console.log('🏺 Pottery is floating...');
