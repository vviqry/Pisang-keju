/* ========================================
   PISANG KEJU CRISPY JEFRI - JAVASCRIPT
   ======================================== */

// WhatsApp Configuration
const CONFIG = {
    whatsappNumber: '6289561946593', // Format tanpa + dan spasi
    messages: {
        chatbot: 'Halo, saya mau tanya-tanya dulu nih tentang Pisang Keju Crispy... 🍌',
        order: 'Halo Kak, saya mau order Pisang Keju Crispy! 🍌🧀',
        orderWithPaket: (paket) => `Halo Kak, saya mau order:\n\n📦 ${paket}\n\nMohon info ketersediaannya ya! 🍌🧀`
    },
    openHour: 10, // 10:00
    closeHour: 22 // 22:00
};

// Generate WhatsApp URL
function getWhatsAppUrl(message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

// Open WhatsApp
function openWhatsApp(message) {
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank');
}

// Check if store is open
function isStoreOpen() {
    const now = new Date();
    const hour = now.getHours();
    return hour >= CONFIG.openHour && hour < CONFIG.closeHour;
}

// Update status badge
function updateStatusBadge() {
    const statusBadge = document.getElementById('open-status');
    if (!statusBadge) return;
    
    const isOpen = isStoreOpen();
    const statusText = statusBadge.querySelector('.status-text');
    
    if (isOpen) {
        statusBadge.classList.add('open');
        statusBadge.classList.remove('closed');
        statusText.textContent = 'Sedang Buka';
    } else {
        statusBadge.classList.add('closed');
        statusBadge.classList.remove('open');
        statusText.textContent = 'Tutup (Buka jam 10:00)';
    }
}

// Initialize chatbot button
function initChatbotButton() {
    const chatbotBtn = document.getElementById('chatbot-btn');
    if (!chatbotBtn) return;
    
    chatbotBtn.addEventListener('click', () => {
        openWhatsApp(CONFIG.messages.chatbot);
    });
}

// Initialize main CTA button
function initMainCTAButton() {
    const ctaBtn = document.getElementById('main-cta-btn');
    if (!ctaBtn) return;
    
    ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openWhatsApp(CONFIG.messages.order);
    });
}

// Initialize menu order buttons
function initMenuButtons() {
    const menuButtons = document.querySelectorAll('.menu-card-btn');
    
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const paket = btn.dataset.paket;
            if (paket) {
                openWhatsApp(CONFIG.messages.orderWithPaket(paket));
            }
        });
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.menu-card, .info-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animation class handler
document.addEventListener('DOMContentLoaded', () => {
    // Add CSS for animate-in class
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// Initialize everything
function init() {
    initChatbotButton();
    initMainCTAButton();
    initMenuButtons();
    initSmoothScroll();
    initScrollAnimations();
    updateStatusBadge();
    
    // Update status every minute
    setInterval(updateStatusBadge, 60000);
    
    console.log('🍌 Pisang Keju Crispy Jefri - Website Loaded! 🧀');
}

// Run when DOM is ready
document.addEventListener('DOMContentLoaded', init);
