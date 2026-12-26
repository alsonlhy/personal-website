(function () {
    'use strict';

    const $ = id => document.getElementById(id);

    /* Skyline: a drawing of HDB blocks, by day at the top and by night at the bottom */

    const heights = [58, 74, 74, 50, 66, 88, 88, 62, 46, 70, 54, 80, 96, 68, 68, 52, 76, 60, 90, 72, 48, 84, 84, 100];
    [$('skyline'), $('skyline-night')].forEach(root => {
        heights.forEach((height, i) => {
            const block = document.createElement('span');
            block.className = `block paint-${i * 3 % 5}`;
            block.style.setProperty('--h', height / 100);
            block.style.setProperty('--i', i);
            root.append(block);
        });
    });

    /* Navigation */

    (function navigation() {
        const nav = document.querySelector('.site-nav');
        const toggle = nav.querySelector('.nav-toggle');
        const links = [...nav.querySelectorAll('nav a[href^="#"]')];
        const setOpen = open => {
            nav.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open);
            toggle.textContent = open ? 'Close' : 'Menu';
        };
        toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
        nav.querySelector('nav').addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                links.forEach(a => {
                    if (a.hash === '#' + id) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main > section').forEach(s => observer.observe(s));
    })();

    /* Contact form */

    (function contactForm() {
        const form = $('contact-form'), status = $('form-status');
        const button = form.querySelector('button[type="submit"]');
        const messages = {
            name: 'Please add your name.',
            email: 'Please enter an email address I can reply to, such as you@example.com.',
            message: 'Please write a message.'
        };
        const fields = Object.keys(messages).map(name => form.elements[name]);
        form.noValidate = true;

        function check(field) {
            const ok = field.value.trim() !== '' && field.validity.valid;
            $('error-' + field.name).textContent = ok ? '' : messages[field.name];
            field.setAttribute('aria-invalid', !ok);
            return ok;
        }
        fields.forEach(field => field.addEventListener('input', () => {
            if (field.getAttribute('aria-invalid') === 'true') check(field);
        }));

        form.addEventListener('submit', async e => {
            e.preventDefault();
            status.textContent = '';
            status.className = 'form-status';
            const bad = fields.filter(field => !check(field));
            if (bad.length) { bad[0].focus(); return; }

            button.disabled = true;
            button.textContent = 'Sending';
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' }
                });
                const result = await response.json();
                if (!response.ok || !result.success) throw new Error(result.message || response.status);
                form.reset();
                status.textContent = 'Message sent. Thank you, I will reply by email.';
            } catch (error) {
                console.error('Contact form:', error);
                status.classList.add('is-error');
                status.textContent = 'Your message was not sent. Please try again, or email me at alsonlamhongyao@gmail.com.';
            } finally {
                button.disabled = false;
                button.textContent = 'Send message';
            }
        });
    })();

    $('year').textContent = new Date().getFullYear();
})();
