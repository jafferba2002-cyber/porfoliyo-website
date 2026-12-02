// Mobile menu toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        menu.classList.add('hidden');
        const id = this.getAttribute('href');
        if (id === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.querySelector(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Close Resume dropdowns when clicking outside
document.addEventListener('click', (e) => {
    document.querySelectorAll('details[open]').forEach(d => {
        if (!d.contains(e.target)) d.removeAttribute('open');
    });
});

const contactForm = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');

function showEmailError() {
    emailError.textContent = 'Enter a valid email address';
    emailError.classList.remove('hidden');
}

function clearEmailError() {
    emailError.textContent = '';
    emailError.classList.add('hidden');
}

function isValidEmail(email) {
    if (!email || typeof email !== 'string') return false;

    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

emailInput.addEventListener('input', function () {
    if (this.value.trim() === '') {
        this.setCustomValidity('');
        clearEmailError();
        return;
    }

    const valid = isValidEmail(this.value);
    this.setCustomValidity(valid ? '' : 'Enter a valid email address');

    if (valid) {
        clearEmailError();
    } else {
        showEmailError();
    }
});

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    if (!nameInput.value.trim()) {
        nameInput.setCustomValidity('Please enter your name');
        nameInput.reportValidity();
        nameInput.addEventListener('input', () => nameInput.setCustomValidity(''), { once: true });
        return;
    }

    const emailValue = emailInput.value.trim();

    if (!isValidEmail(emailValue)) {
        emailInput.setCustomValidity('Enter a valid email address');
        showEmailError();
        emailInput.focus();
        return;
    }

    if (!messageInput.value.trim()) {
        messageInput.setCustomValidity('Please enter a message');
        messageInput.reportValidity();
        messageInput.addEventListener('input', () => messageInput.setCustomValidity(''), { once: true });
        return;
    }

    clearEmailError();
    emailInput.setCustomValidity('');

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const status = document.getElementById('form-status');
    const originalLabel = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.classList.add('hidden');

    // Netlify Forms: POST url-encoded data (including the hidden form-name field) to the site root
    fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(contactForm)).toString()
    })
        .then((res) => {
            if (!res.ok) throw new Error('Form submission failed: ' + res.status);
            contactForm.reset();
            status.textContent = 'Thank you! Your message has been sent.';
            status.className = 'mt-4 text-sm text-center text-green-700';
        })
        .catch(() => {
            status.textContent = 'Sorry, something went wrong. Please try again later.';
            status.className = 'mt-4 text-sm text-center text-red-600';
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
        });
});
