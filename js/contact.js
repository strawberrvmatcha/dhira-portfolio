document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const message = document.getElementById('contact-message');
    const counter = document.getElementById('message-counter');
    const status = document.getElementById('contact-status');
    const copy = document.getElementById('copy-email');
    const email = document.querySelector('.contact-details a[href^="mailto:"]');
    copy?.addEventListener('click', async () => {
        const feedback = document.getElementById('copy-status');
        try {
            await navigator.clipboard.writeText(email.getAttribute('href').slice(7));
            feedback.textContent = 'Email copied!';
        } catch {
            feedback.textContent = 'Unable to copy. You can select the email address manually.';
        }
    });
    if (!form || !message || !counter || !status) return;
    const updateCounter = () => counter.textContent = `${message.value.length} / ${message.maxLength}`;
    message.addEventListener('input', updateCounter);
    updateCounter();
    const fields = [...form.querySelectorAll('input[required], textarea[required]')];
    fields.forEach(field => field.addEventListener('input', () => field.setCustomValidity('')));
    const submit = form.querySelector('button[type="submit"]');
    const label = submit.querySelector('span');
    form.addEventListener('submit', async event => {
        event.preventDefault();
        fields.forEach(field => field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.'));
        if (!form.reportValidity() || submit.disabled) return;
        const endpoint = form.dataset.endpoint.trim();
        if (!endpoint) {
            status.dataset.state = 'error';
            status.textContent = 'Online messaging is not configured yet. Please use the email link above.';
            return;
        }
        submit.disabled = true;
        label.textContent = 'Sending...';
        status.textContent = '';
        try {
            const response = await fetch(endpoint, {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}});
            if (!response.ok) throw new Error('Submission failed');
            form.reset();
            updateCounter();
            status.dataset.state = 'success';
            status.textContent = 'Thank you! Your message has been sent.';
        } catch {
            status.dataset.state = 'error';
            status.textContent = 'Unable to send your message. Please try again or use the email link.';
        } finally {
            submit.disabled = false;
            label.textContent = 'Send Message';
        }
    });
});
