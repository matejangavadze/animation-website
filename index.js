// Beverage data - will be loaded from data.json or use embedded fallback
let beverages = [
    {
        id: 1,
        name: "Cranberry Apple Raspberry",
        description: "Experience the perfect blend of tart cranberries, crisp apples, and sweet raspberries. Made with 100% natural flavors and packed with Vitamin C to keep you refreshed all day long.",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=600&fit=crop",
        bgPrimary: "#c026d3",
        bgSecondary: "#7c3aed"
    },
    {
        id: 2,
        name: "Tropical Mango Passion",
        description: "Escape to paradise with our exotic blend of ripe mangoes and passion fruit. A tropical sensation that brings sunshine to every sip, loaded with natural vitamins.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=600&fit=crop",
        bgPrimary: "#f59e0b",
        bgSecondary: "#ea580c"
    },
    {
        id: 3,
        name: "Berry Blast Fusion",
        description: "An explosion of mixed berries in every bottle. Blueberries, strawberries, and blackberries come together for the ultimate antioxidant-rich refreshment.",
        image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=400&h=600&fit=crop",
        bgPrimary: "#4f46e5",
        bgSecondary: "#7c3aed"
    },
    {
        id: 4,
        name: "Citrus Sunrise Blend",
        description: "Wake up to the bright, zesty combination of oranges, grapefruits, and a hint of lemon. Pure citrus energy to jumpstart your morning routine.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=600&fit=crop",
        bgPrimary: "#dc2626",
        bgSecondary: "#f59e0b"
    },
    {
        id: 5,
        name: "Green Garden Refresh",
        description: "A revitalizing mix of cucumber, mint, and green apple. Clean, crisp, and incredibly refreshing—nature's perfect hydration solution.",
        image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=600&fit=crop",
        bgPrimary: "#16a34a",
        bgSecondary: "#0d9488"
    }
];

let currentIndex = 0;
let isAnimating = false;
let activeBgLayer = 1;

// DOM Elements
const title = document.getElementById('title');
const description = document.getElementById('description');
const btn = document.getElementById('btn');
const bottle = document.getElementById('bottle');
const pagination = document.getElementById('pagination');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const bgLayer1 = document.getElementById('bgLayer1');
const bgLayer2 = document.getElementById('bgLayer2');
const particlesContainer = document.getElementById('particles');

// Initialize the app
async function init() {
    // Try to load from JSON (works with server)
    try {
        const response = await fetch('data.json');
        if (response.ok) {
            const data = await response.json();
            beverages = data.beverages;
        }
    } catch (error) {
        console.log('Using embedded data');
    }

    // Create pagination dots
    beverages.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        pagination.appendChild(dot);
    });

    // Set initial content
    const bev = beverages[0];
    title.textContent = bev.name;
    description.textContent = bev.description;
    bottle.src = bev.image;
    
    // Set initial background
    bgLayer1.style.background = `linear-gradient(135deg, ${bev.bgSecondary} 0%, ${bev.bgPrimary} 50%, ${bev.bgPrimary} 100%)`;

    // Create floating particles
    createParticles();
}

// Create floating particles
function createParticles() {
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 15 + 5) + 'px';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Update background with crossfade
function updateBackground(bev) {
    const gradient = `linear-gradient(135deg, ${bev.bgSecondary} 0%, ${bev.bgPrimary} 50%, ${bev.bgPrimary} 100%)`;
    
    if (activeBgLayer === 1) {
        bgLayer2.style.background = gradient;
        bgLayer2.style.opacity = '1';
        bgLayer1.style.opacity = '0';
        activeBgLayer = 2;
    } else {
        bgLayer1.style.background = gradient;
        bgLayer1.style.opacity = '1';
        bgLayer2.style.opacity = '0';
        activeBgLayer = 1;
    }
}

// Update pagination dots
function updatePagination() {
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Navigate between beverages
function navigate(direction) {
    if (isAnimating) return;
    isAnimating = true;

    const newIndex = direction === 'next' 
        ? (currentIndex + 1) % beverages.length
        : (currentIndex - 1 + beverages.length) % beverages.length;

    // Add exit animations
    title.classList.add('exit');
    description.classList.add('exit');
    btn.classList.add('exit');
    
    // Direction-specific bottle exit
    if (direction === 'next') {
        bottle.classList.add('exit-left');
    } else {
        bottle.classList.add('exit-right');
    }

    setTimeout(() => {
        // Update content
        const bev = beverages[newIndex];
        title.textContent = bev.name;
        description.textContent = bev.description;
        bottle.src = bev.image;
        
        // Update background
        updateBackground(bev);

        // Remove exit classes
        title.classList.remove('exit');
        description.classList.remove('exit');
        btn.classList.remove('exit');
        bottle.classList.remove('exit-left', 'exit-right');

        // Reset animations
        title.style.animation = 'none';
        description.style.animation = 'none';
        btn.style.animation = 'none';
        bottle.style.animation = 'none';

        // Force reflow
        void title.offsetWidth;

        // Re-apply enter animations
        title.style.animation = '';
        description.style.animation = '';
        btn.style.animation = '';
        
        // Apply direction-specific bottle animation
        if (direction === 'next') {
            bottle.classList.add('enter-right');
        } else {
            bottle.classList.add('enter-left');
        }

        setTimeout(() => {
            bottle.classList.remove('enter-right', 'enter-left');
            bottle.style.animation = '';
        }, 500);

        currentIndex = newIndex;
        updatePagination();
        
        setTimeout(() => {
            isAnimating = false;
        }, 300);
    }, 350);
}

// Go to specific slide
function goToSlide(index) {
    if (isAnimating || index === currentIndex) return;
    const direction = index > currentIndex ? 'next' : 'prev';
    currentIndex = index - (direction === 'next' ? 1 : -1);
    navigate(direction);
}

// Event listeners
nextBtn.addEventListener('click', () => navigate('next'));
prevBtn.addEventListener('click', () => navigate('prev'));

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        navigate('next');
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        navigate('prev');
    }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            navigate('next');
        } else {
            navigate('prev');
        }
    }
});

// Initialize on DOM ready
init();
