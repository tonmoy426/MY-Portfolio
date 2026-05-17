// ===== DATE & TIME =====
function updateDateTime() {
    const now = new Date();
    const format = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('datetime').textContent = now.toLocaleDateString('en-US', format);
}

updateDateTime();
setInterval(updateDateTime, 1000);


// ===== FORM VALIDATION =====
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const message = document.getElementById('message').value.trim();

    // Name
    if (name === '' || name.length < 3 || !/^[a-zA-Z\s]+$/.test(name)) {
        alert('Please enter a valid name (letters only, at least 3 characters).');
        return;
    }

    // Email
    if (email === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Phone
    if (phone === '' || !/^[\d\s+()-]{7,15}$/.test(phone)) {
        alert('Please enter a valid phone number.');
        return;
    }

    // Address (optional)
    if (address !== '' && address.length < 5) {
        alert('Address must be at least 5 characters.');
        return;
    }

    // Message
    if (message === '' || message.length < 10) {
        alert('Please enter a message (at least 10 characters).');
        return;
    }

    // All good
    alert('Message sent successfully!');
    this.reset();
});