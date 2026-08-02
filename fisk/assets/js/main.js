/* ==================================================
   FISK ENTERPRISE - MAIN.JS
   Mobile menu, scroll effects, counters, form
   ================================================== */

(function () {
    'use strict';

    /* ===== Mobile Menu ===== */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    function openMenu() {
        if (!mobileMenu || !hamburger) return;
        mobileMenu.classList.add('open');
        mobileMenuBackdrop && mobileMenuBackdrop.classList.add('open');
        hamburger.classList.add('is-open');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileMenu.setAttribute('aria-hidden', 'false');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        if (!mobileMenu || !hamburger) return;
        mobileMenu.classList.remove('open');
        mobileMenuBackdrop && mobileMenuBackdrop.classList.remove('open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('menu-open');
    }

    function toggleMenu() {
        if (!mobileMenu) return;
        if (mobileMenu.classList.contains('open')) closeMenu();
        else openMenu();
    }

    if (hamburger) hamburger.addEventListener('click', toggleMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMenu);
    if (mobileMenuBackdrop) mobileMenuBackdrop.addEventListener('click', closeMenu);
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    /* ===== Active Nav + Scroll Effects ===== */
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link, .mobile-menu__link');

    function updateActiveNav() {
        if (!sections.length) return;
        const scrollPos = (window.pageYOffset || document.documentElement.scrollTop) + 120;
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('is-active');
            const href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('is-active');
            }
        });
    }

    function updateScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (header) header.classList.toggle('is-scrolled', scrollTop > 30);
        if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 600);
        updateActiveNav();
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    /* ===== Smooth Scroll ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ===== Counter Animation ===== */
    const counters = document.querySelectorAll('[data-count]');

    function animateCounter(el) {
        if (el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';
        const target = parseInt(el.dataset.count, 10);
        const duration = 1800;
        const start = performance.now();
        el.classList.add('is-counting');

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(eased * target);
            el.textContent = value.toLocaleString('bg-BG');
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target.toLocaleString('bg-BG');
                el.classList.remove('is-counting');
            }
        }
        requestAnimationFrame(step);
    }

    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    }

    function checkCounters() {
        counters.forEach(c => {
            if (isInViewport(c)) animateCounter(c);
        });
    }

    let scrollTimer;
    window.addEventListener('scroll', () => {
        if (scrollTimer) return;
        scrollTimer = setTimeout(() => {
            checkCounters();
            scrollTimer = null;
        }, 100);
    }, { passive: true });

    setTimeout(checkCounters, 500);
    setTimeout(checkCounters, 1500);

    /* ===== Scroll Reveal ===== */
    const revealElements = document.querySelectorAll(
        '.service-card, .main-service, .testimonial, .project-card, .about__feature, .contact__card, .section-head'
    );
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ===== Back to Top ===== */
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===== Contact Form ===== */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>Изпращане...</span>';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                contactForm.reset();
                if (formSuccess) formSuccess.classList.add('is-visible');
                setTimeout(() => formSuccess && formSuccess.classList.remove('is-visible'), 6000);
            }, 1500);
        });
    }

})();
