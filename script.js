// Typing Animation
const typingTexts = ['Software Developer', 'ML Engineer', 'Cloud Enthusiast', 'Problem Solver', 'Data Science Learner'];
let typeIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    const current = typingTexts[typeIndex];
    if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeText, 1800);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typeIndex = (typeIndex + 1) % typingTexts.length;
    }
    setTimeout(typeText, isDeleting ? 55 : 100);
}

// Scroll Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add slight stagger for cert grid items based on DOM order
            if (entry.target.classList.contains('stagger-item')) {
                entry.target.style.animationDelay = `${(index % 4) * 0.15}s`;
            }
            entry.target.classList.add('visible');
            // Stop observing once animated
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select all elements to animate
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .slide-in-left, .slide-in-right, .scale-in, .stagger-item');
    animatedElements.forEach(el => observer.observe(el));

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
         // Trigger intro animation for navbar
         setTimeout(() => {
             navbar.classList.add('visible');
         }, 100);
    }

    // Start typing animation
    setTimeout(typeText, 600);
});

// Certificate Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const certCards = document.querySelectorAll('.cert-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active class toggle
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        certCards.forEach(card => {
            // Apply scale-out animation
            card.style.transform = 'scale(0.8)';
            card.style.opacity = '0';
            
            setTimeout(() => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || filter === category) {
                    card.style.display = 'block';
                    // Re-apply scale-in
                    setTimeout(() => {
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            }, 300); // Wait for transition
        });
    });
});

// Certificate Modal Logic
const modal = document.getElementById('certModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.querySelector('.close-modal');
const certImgWrappers = document.querySelectorAll('.cert-img-wrapper');

certImgWrappers.forEach(wrapper => {
    wrapper.addEventListener('click', () => {
        const fullImgSrc = wrapper.getAttribute('data-img');
        if (fullImgSrc) {
            modalImg.src = fullImgSrc;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }
    });
});

// Close modal logic
const hideModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scroll
    setTimeout(() => {
        modalImg.src = '';
    }, 400); // Wait for end of transition
};

if (closeModal) {
    closeModal.addEventListener('click', hideModal);
}

if (modal) {
    modal.addEventListener('click', (e) => {
        // If background clicked (not image itself)
        if (e.target === modal || e.target.classList.contains('modal-bg')) {
            hideModal();
        }
    });
}
