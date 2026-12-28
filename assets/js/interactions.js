document.addEventListener('DOMContentLoaded', () => {
    // 1. Subtle ambient mouse glow
    document.addEventListener('mousemove', (e) => {
        document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

    // 2. Mobile navigation drawer
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Active navigation scroll-spy
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navItems = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (sections.length && navItems.length && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navItems.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    // 4. Filterable flagship work cards
    const pills = Array.from(document.querySelectorAll('.filter-pill'));
    const cards = Array.from(document.querySelectorAll('[data-category]'));
    pills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const filter = pill.getAttribute('data-filter');
            pills.forEach((p) => p.classList.toggle('active', p === pill));
            cards.forEach((card) => {
                const cats = (card.getAttribute('data-category') || '').split(' ');
                const show = filter === 'all' || cats.includes(filter);
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    // 5. Copy email button with toast feedback
    const copyBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('toast');
    if (copyBtn && toast) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText('ai.avdhesh@gmail.com');
                toast.textContent = 'Copied ai.avdhesh@gmail.com to clipboard';
            } catch {
                toast.textContent = 'Email: ai.avdhesh@gmail.com';
            }
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2400);
        });
    }
});
