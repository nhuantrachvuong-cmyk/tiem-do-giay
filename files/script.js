/* ================================
   紙魂館 • Interactive JavaScript
   Dark Fantasy Occult Interactions
   ================================ */

// ===== CUSTOM CURSOR =====
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.cursor-butterfly');
    
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Hide cursor on touch devices
        if ('ontouchstart' in window) {
            cursor.style.display = 'none';
        }
    }
});

// ===== CLICK PETAL EFFECTS =====
document.addEventListener('click', (e) => {
    const clickEffects = document.querySelector('.click-effects');
    if (!clickEffects) return;
    
    // Create multiple petals on click
    const petalCount = 8;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random position around click point
        const angle = (Math.PI * 2 * i) / petalCount;
        const distance = 20 + Math.random() * 30;
        const startX = e.clientX + Math.cos(angle) * distance;
        const startY = e.clientY + Math.sin(angle) * distance;
        
        petal.style.left = startX + 'px';
        petal.style.top = startY + 'px';
        
        // Random rotation and size
        petal.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`;
        
        clickEffects.appendChild(petal);
        
        // Remove petal after animation
        setTimeout(() => {
            petal.remove();
        }, 3000);
    }
});

// ===== MOBILE NAVIGATION TOGGLE =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ===== CHARACTER CARD EXPANSION =====
document.querySelectorAll('.character-card').forEach(card => {
    const expandButton = card.querySelector('.expand-button');
    
    if (expandButton) {
        expandButton.addEventListener('click', () => {
            card.classList.toggle('expanded');
            
            // Update button text
            const buttonText = expandButton.querySelector('span');
            if (card.classList.contains('expanded')) {
                buttonText.textContent = 'Thu Gọn';
            } else {
                buttonText.textContent = 'Xem Chi Tiết';
            }
        });
    }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in animation to elements
document.querySelectorAll('.welcome-card, .featured-item, .blog-post, .character-card, .sub-project, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// ===== GLOWING TEXT EFFECT ON HOVER =====
document.querySelectorAll('.chinese-title, .logo-text').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.textShadow = '0 0 50px #ff0000, 0 0 100px #ff0000';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.textShadow = '';
    });
});

// ===== FLOATING ELEMENTS INTERACTION =====
const floatingElements = document.querySelectorAll('.lantern, .talisman');

floatingElements.forEach((element, index) => {
    // Random delay for each element
    element.style.animationDelay = `${-index * 3}s`;
    
    // Add mouse interaction
    document.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const elementCenterX = rect.left + rect.width / 2;
        const elementCenterY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - elementCenterX) * 0.01;
        const deltaY = (e.clientY - elementCenterY) * 0.01;
        
        element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });
});

// ===== IMAGE MODAL (for future implementation) =====
// This can be used to show larger versions of images
const createImageModal = () => {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        justify-content: center;
        align-items: center;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border: 3px solid #dc143c;
        border-radius: 10px;
        box-shadow: 0 0 50px rgba(220, 20, 60, 0.7);
    `;
    
    modal.appendChild(img);
    document.body.appendChild(modal);
    
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    return { modal, img };
};

const imageModal = createImageModal();

// Add click handlers to all images that should be expandable
document.querySelectorAll('.character-image img, .featured-image img, .post-image img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', (e) => {
        e.stopPropagation();
        imageModal.img.src = img.src;
        imageModal.modal.style.display = 'flex';
    });
});

// ===== DYNAMIC TIMESTAMP =====
// Update any timestamp elements with current time
const updateTimestamps = () => {
    const timestamps = document.querySelectorAll('[data-timestamp]');
    timestamps.forEach(element => {
        const timestamp = parseInt(element.getAttribute('data-timestamp'));
        const date = new Date(timestamp);
        element.textContent = formatDate(date);
    });
};

const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

// ===== AMBIENT SOUND TOGGLE (Optional Feature) =====
// This creates a toggle button for ambient background sound
const createSoundToggle = () => {
    const toggle = document.createElement('button');
    toggle.className = 'sound-toggle';
    toggle.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path class="sound-wave" d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        </svg>
    `;
    toggle.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 60px;
        height: 60px;
        background: rgba(139, 0, 0, 0.8);
        border: 2px solid #dc143c;
        border-radius: 50%;
        color: #f5e6d3;
        cursor: pointer;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.4s ease;
        box-shadow: 0 0 20px rgba(220, 20, 60, 0.5);
    `;
    
    toggle.addEventListener('mouseenter', () => {
        toggle.style.transform = 'scale(1.1)';
        toggle.style.boxShadow = '0 0 30px rgba(220, 20, 60, 0.8)';
    });
    
    toggle.addEventListener('mouseleave', () => {
        toggle.style.transform = 'scale(1)';
        toggle.style.boxShadow = '0 0 20px rgba(220, 20, 60, 0.5)';
    });
    
    let isMuted = true;
    toggle.addEventListener('click', () => {
        isMuted = !isMuted;
        const soundWave = toggle.querySelector('.sound-wave');
        if (isMuted) {
            soundWave.style.opacity = '0.3';
        } else {
            soundWave.style.opacity = '1';
        }
        // Here you would toggle actual audio playback
        // const audio = document.getElementById('ambient-sound');
        // if (audio) audio.muted = isMuted;
    });
    
    document.body.appendChild(toggle);
};

// Uncomment to enable sound toggle
// createSoundToggle();

// ===== BLOOD DRIP EFFECT (Easter Egg) =====
const createBloodDrip = (x, y) => {
    const drip = document.createElement('div');
    drip.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 3px;
        height: 0;
        background: linear-gradient(180deg, #dc143c 0%, #8b0000 100%);
        pointer-events: none;
        z-index: 9998;
        animation: drip 2s ease-in forwards;
    `;
    
    document.body.appendChild(drip);
    
    setTimeout(() => drip.remove(), 2000);
};

// Add blood drip CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes drip {
        to {
            height: 50px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Randomly trigger blood drip on certain elements
document.querySelectorAll('.seal, .character-seal, .seal-stamp').forEach(element => {
    element.addEventListener('click', (e) => {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.bottom;
        createBloodDrip(x, y);
    });
});

// ===== KONAMI CODE EASTER EGG =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('').includes(konamiSequence.join(''))) {
        activateSecretMode();
        konamiCode = [];
    }
});

const activateSecretMode = () => {
    // Easter egg: Intensify the red glow effect
    document.body.style.filter = 'hue-rotate(10deg) saturate(1.5)';
    
    // Create dramatic effect
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #dc143c;
        pointer-events: none;
        z-index: 99999;
        animation: flash 0.5s ease-out forwards;
    `;
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.remove();
        document.body.style.filter = '';
    }, 500);
    
    // Add temporary floating butterflies
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFloatingButterfly();
        }, i * 100);
    }
};

const createFloatingButterfly = () => {
    const butterfly = document.createElement('div');
    butterfly.style.cssText = `
        position: fixed;
        width: 30px;
        height: 30px;
        left: ${Math.random() * window.innerWidth}px;
        top: ${window.innerHeight}px;
        pointer-events: none;
        z-index: 9999;
        animation: floatUp 5s ease-out forwards;
    `;
    
    butterfly.innerHTML = `
        <div style="position: absolute; width: 15px; height: 20px; background: #dc143c; border-radius: 50% 0 50% 50%; left: 0;"></div>
        <div style="position: absolute; width: 15px; height: 20px; background: #dc143c; border-radius: 0 50% 50% 50%; right: 0;"></div>
    `;
    
    document.body.appendChild(butterfly);
    
    setTimeout(() => butterfly.remove(), 5000);
};

// Add float up animation
style.textContent += `
    @keyframes floatUp {
        to {
            transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll and resize events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Optimize scroll events
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations can be added here
}, 10));

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== CONSOLE MESSAGE (Easter Egg) =====
console.log('%c紙魂館', 'font-size: 48px; font-weight: bold; color: #dc143c; text-shadow: 0 0 20px #ff0000;');
console.log('%c歡迎來到紙魂館 - Welcome to the Paper Soul Hall', 'font-size: 14px; color: #8b0000;');
console.log('%c如果你能看到這個，那代表你也是喜歡探索的靈魂...', 'font-size: 12px; color: #dc143c; font-style: italic;');
console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 10px; color: #6a6a6a;');

// ===== INITIALIZATION =====
console.log('%c✓ 紙魂館 JavaScript Initialized', 'color: #dc143c; font-weight: bold;');
