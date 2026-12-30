const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

toggleBtn.addEventListener('click', function () {
    // Toggles the 'dark-mode' class on and off
    body.classList.toggle('dark-mode');

    // Changes the button text based on the current mode
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️ Light Mode';
    } else {
        toggleBtn.textContent = '🌙 Dark Mode';
    }
});
