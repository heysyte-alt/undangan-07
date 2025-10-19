// Loading Screen
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
    }, 1500);
});

// Cover Envelope Animation
const openEnvelopeBtn = document.getElementById('openEnvelope');
const coverEnvelope = document.querySelector('.cover-envelope');
const mainContent = document.getElementById('mainContent');

openEnvelopeBtn.addEventListener('click', function() {
    // Add ripple effect
    createRipple(this);
    
    // Open envelope
    coverEnvelope.classList.add('opened');
    
    // Show main content after animation
    setTimeout(() => {
        document.getElementById('cover').style.display = 'none';
        mainContent.classList.remove('hidden');
        mainContent.classList.add('fade-in-up');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
});

// Ripple Effect
function createRipple(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Copy to Clipboard Function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Nomor rekening berhasil disalin!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('Nomor rekening berhasil disalin!');
    });
}

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-gold);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        font-size: 0.9rem;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// RSVP Form Submission
const rsvpForm = document.getElementById('rsvpForm');
rsvpForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showToast('Konfirmasi kehadiran berhasil dikirim!');

    // Reset form
    this.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Add success animation
        submitBtn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        setTimeout(() => {
            submitBtn.style.background = '';
        }, 2000);
        
    }, 2000);
});

// Physical Gift Button
const physicalGiftBtn = document.querySelector('.btn-physical-gift');
physicalGiftBtn.addEventListener('click', function() {
    showToast('Fitur kado fisik akan segera tersedia!');
});

// Maps Button
const mapsButtons = document.querySelectorAll('.btn-maps');
mapsButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // You can replace this with actual Google Maps integration
        showToast('Membuka lokasi di Google Maps...');
    });
});

// Gallery Swipe Enhancement
const galleryContainer = document.querySelector('.gallery-container');
let isScrolling = false;

galleryContainer.addEventListener('scroll', function() {
    if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(() => {
            // Add any scroll-based animations here
            isScrolling = false;
        });
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Smooth Scrolling for Anchor Links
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

// Add ripple effect to all buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('btn-copy') || this.classList.contains('btn-maps') || this.classList.contains('btn-physical-gift')) {
            createRipple(this);
        }
    });
});

// Touch Events for Mobile
let touchStartX = 0;
let touchEndX = 0;

galleryContainer.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

galleryContainer.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left
            galleryContainer.scrollBy({ left: 200, behavior: 'smooth' });
        } else {
            // Swipe right
            galleryContainer.scrollBy({ left: -200, behavior: 'smooth' });
        }
    }
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add floating hearts animation
    createFloatingHearts();
    
    // Add confetti on form submission
    const form = document.getElementById('rsvpForm');
    form.addEventListener('submit', function() {
        setTimeout(() => {
            createConfetti();
        }, 1000);
    });
});

// Floating Hearts Animation
function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
    `;
    document.body.appendChild(heartsContainer);
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            createHeart(heartsContainer);
        }
    }, 2000);
}

function createHeart(container) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        bottom: -50px;
        font-size: ${Math.random() * 20 + 15}px;
        animation: float-up 4s linear forwards;
        opacity: 0.7;
    `;
    
    container.appendChild(heart);
    
    setTimeout(() => {
        container.removeChild(heart);
    }, 4000);
}

// Confetti Animation
function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 10000;
    `;
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 50; i++) {
        createConfettiPiece(confettiContainer);
    }
    
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 3000);
}

function createConfettiPiece(container) {
    const piece = document.createElement('div');
    piece.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: -10px;
        width: 10px;
        height: 10px;
        background: ${['#FFD700', '#D4AF37', '#FF6B6B', '#4ECDC4', '#45B7D1'][Math.floor(Math.random() * 5)]};
        animation: confetti-fall 3s linear forwards;
    `;
    
    container.appendChild(piece);
}

// Add CSS for animations
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes float-up {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes confetti-fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(animationStyle);

// Add some programming-related easter eggs
let clickCount = 0;
const easterEggTrigger = 7;

document.addEventListener('click', function() {
    clickCount++;
    if (clickCount === easterEggTrigger) {
        showToast('🎉 Easter Egg: Made with ❤️ and JavaScript!');
        clickCount = 0;
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        showToast('⌨️ Keyboard shortcut detected!');
    }
});

// Add some fun console messages
console.log('%c🎉 Welcome to Anissa & Hamzah\'s Wedding Invitation!', 'color: #D4AF37; font-size: 20px; font-weight: bold;');
console.log('%c💻 Made with HTML, CSS, and JavaScript', 'color: #666; font-size: 14px;');
console.log('%c📱 Optimized for mobile devices', 'color: #666; font-size: 14px;');
console.log('%c💝 Best wishes for the happy couple!', 'color: #FF6B6B; font-size: 16px; font-weight: bold;');