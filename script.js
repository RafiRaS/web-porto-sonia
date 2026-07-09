// Array of portfolio image filenames
const portfolioImages = [
    "WhatsApp Image 2026-07-08 at 23.07.29 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.29.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.30.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.37.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.42.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.47 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.47.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.48 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.48 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.48 (3).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.48.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.49 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.49 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.49 (3).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.49.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.50 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.50.jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.51 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.51 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.07.51.jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.22 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.22 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.22.jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.23 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.23 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.23.jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.25.jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.26 (1).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.26 (2).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.26 (3).jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.26.jpeg",
    "WhatsApp Image 2026-07-08 at 23.13.27.jpeg"
];

document.addEventListener("DOMContentLoaded", () => {
    const portfolioGrid = document.getElementById("portfolio-grid");

    // Inject images into portfolio slider (twice for infinite scroll effect)
    const renderImages = () => {
        portfolioImages.forEach(imgName => {
        const item = document.createElement("div");
        item.className = "portfolio-item";
        
        // Use encodeURIComponent to handle spaces and parentheses in URL, except keep the dot
        const encodedName = encodeURIComponent(imgName);
        
        item.innerHTML = `
            <img src="assets/${encodedName}" alt="Makeup Portfolio" loading="lazy">
            <div class="portfolio-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        
        // Optional: add lightbox functionality here by adding click event
        item.addEventListener("click", () => {
            // Very simple lightbox (could be enhanced)
            const lightbox = document.createElement("div");
            lightbox.style.position = "fixed";
            lightbox.style.top = "0";
            lightbox.style.left = "0";
            lightbox.style.width = "100%";
            lightbox.style.height = "100%";
            lightbox.style.backgroundColor = "rgba(0,0,0,0.9)";
            lightbox.style.display = "flex";
            lightbox.style.alignItems = "center";
            lightbox.style.justifyContent = "center";
            lightbox.style.zIndex = "2000";
            lightbox.style.cursor = "pointer";
            
            const img = document.createElement("img");
            img.src = `assets/${encodedName}`;
            img.style.maxWidth = "90%";
            img.style.maxHeight = "90%";
            img.style.objectFit = "contain";
            img.style.borderRadius = "4px";
            img.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
            
            lightbox.appendChild(img);
            document.body.appendChild(lightbox);
            
            lightbox.addEventListener("click", () => {
                lightbox.remove();
            });
        });
        
        portfolioGrid.appendChild(item);
        });
    };

    // Render twice to create a seamless infinite loop
    renderImages();
    renderImages();

    // JS-based Discrete Auto Slide with Progress Bar
    const wrapper = document.getElementById("portfolio-wrapper");
    const progressBar = document.getElementById("portfolio-progress");
    const slideInterval = 4000; // 4 seconds per slide
    let progress = 0;
    let isHovered = false;
    let isManualScrolling = false;
    let lastTime = performance.now();
    let animationFrameId;

    function animateTimer(currentTime) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;

        if (!isHovered && !isManualScrolling) {
            progress += (deltaTime / slideInterval) * 100;
            
            if (progress >= 100) {
                progress = 0;
                // Auto slide to next
                if (wrapper.scrollLeft >= wrapper.scrollWidth / 2) {
                    wrapper.scrollLeft = 0; // Seamless reset
                }
                wrapper.scrollBy({ left: 324, behavior: 'smooth' });
                // Pause timer briefly during slide animation
                isManualScrolling = true;
                setTimeout(() => {
                    isManualScrolling = false;
                    lastTime = performance.now();
                }, 800);
            }
            
            progressBar.style.width = `${progress}%`;
        } else {
            // Keep lastTime updated even when paused so it doesn't jump
            lastTime = currentTime;
        }

        animationFrameId = requestAnimationFrame(animateTimer);
    }

    // Start timer
    setTimeout(() => {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(animateTimer);
    }, 500);

    // Pause on hover or touch
    wrapper.addEventListener('mouseenter', () => isHovered = true);
    wrapper.addEventListener('mouseleave', () => {
        isHovered = false;
        lastTime = performance.now();
    });
    wrapper.addEventListener('touchstart', () => isHovered = true);
    wrapper.addEventListener('touchend', () => {
        setTimeout(() => {
            isHovered = false;
            lastTime = performance.now();
        }, 1500);
    });

    // Manual navigation buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    function resetTimer() {
        progress = 0;
        progressBar.style.width = '0%';
        isManualScrolling = true;
        setTimeout(() => {
            isManualScrolling = false;
            lastTime = performance.now();
        }, 800);
    }

    prevBtn.addEventListener('click', () => {
        if (wrapper.scrollLeft <= 324) {
            wrapper.scrollLeft += wrapper.scrollWidth / 2;
        }
        wrapper.scrollBy({ left: -324, behavior: 'smooth' });
        resetTimer();
    });

    nextBtn.addEventListener('click', () => {
        if (wrapper.scrollLeft >= wrapper.scrollWidth / 2) {
            wrapper.scrollLeft = 0;
        }
        wrapper.scrollBy({ left: 324, behavior: 'smooth' });
        resetTimer();
    });

    // Scroll Animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('.about-image, .about-text, .section-title, .section-subtitle, .book-card, .faq-item');
    animateElements.forEach(el => {
        el.classList.add('hidden-animate');
        observer.observe(el);
    });

    // Navbar scroll effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(18, 18, 18, 0.95)";
            navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
        } else {
            navbar.style.background = "rgba(18, 18, 18, 0.8)";
            navbar.style.boxShadow = "none";
        }
    });

    // Mobile Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});
