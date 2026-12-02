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
    contactForm.submit();
});
