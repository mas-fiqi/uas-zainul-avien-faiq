// Main JavaScript for Pamekasan News

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Real-time Clock
    initClock();
    
    // 2. Navbar Scroll Effect
    initNavbarScroll();
    
    // 3. Initialize Tooltips/Popovers (Bootstrap 5)
    initBootstrapComponents();
});

// --- Real-time Clock ---
function initClock() {
    const dateEl = document.getElementById('current-date');
    const timeEl = document.getElementById('current-time');
    
    if (!dateEl || !timeEl) return;

    const updateTime = () => {
        const now = new Date();
        
        // Format Date: Monday, 4 January 2026
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('id-ID', dateOptions); // Using ID locale for flavor
        
        // Format Time: 14:30:45
        timeEl.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    updateTime();
    setInterval(updateTime, 1000);
}

// --- Navbar Scroll Effect ---
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// --- Bootstrap Components ---
function initBootstrapComponents() {
    // Enable popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    const popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl)
    })
    
    // Enable tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })
}