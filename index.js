/* ============================================
   CARITAS UNIVERSITY — Interactive Behaviors
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM References ---
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = mobileNav.querySelectorAll('.mobile-nav__link');
    const revealElements = document.querySelectorAll('.reveal');

    // --- Sticky Header on Scroll ---
    const handleScroll = () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run on load

    // --- Mobile Menu Toggle ---
    const toggleMobileNav = () => {
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMobileNav);

    // Close button inside mobile nav
    const mobileNavClose = document.getElementById('mobileNavClose');
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', toggleMobileNav);
    }

    // Close mobile nav on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMobileNav();
            }
        });
    });

    // Also close on the mobile "Apply Now" button
    const mobileApply = mobileNav.querySelector('.btn');
    if (mobileApply) {
        mobileApply.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMobileNav();
            }
        });
    }

    // --- Scroll Reveal (Intersection Observer) ---
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target); // Only animate once
                }
            });
        },
        {
            threshold: 0.02, // Lowered from 0.15 to ensure very tall elements (like the Management grid) trigger on scroll
            rootMargin: '0px 0px -40px 0px',
        }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const offsetTop = targetEl.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth',
                });
            }
        });
    });

    // --- Newsletter Form (prevent default, show feedback) ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#4ade80';
            btn.style.color = '#fff';
            input.value = '';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 2500);
        });
    }

    // --- Counter Animation for Hero Stats ---
    const statNumbers = document.querySelectorAll('.hero__stat-number');
    const animateCounter = (el) => {
        const text = el.textContent.trim();
        const hasPlus = text.includes('+');
        const hasK = text.includes('K');
        let target = parseInt(text.replace(/[^0-9]/g, ''));

        if (hasK) target = target; // Keep raw number e.g., 10 for "10K+"

        let current = 0;
        const duration = 1800;
        const stepTime = Math.max(Math.floor(duration / target), 30);

        const timer = setInterval(() => {
            current += 1;
            let display = current.toString();
            if (hasK) display += 'K';
            if (hasPlus) display += '+';
            el.textContent = display;

            if (current >= target) {
                clearInterval(timer);
            }
        }, stepTime);
    };

    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => animateCounter(num));
                    statsObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    const statsContainer = document.querySelector('.hero__stats');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }
});
