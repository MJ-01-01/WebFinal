/* Individual Portfolio Page Interactive System Script */

document.addEventListener("DOMContentLoaded", () => {
    // Grab the toggle button element from the DOM
    const localToggleBtn = document.getElementById('localThemeToggle');

    // Check localStorage on load to see if the user previously chosen light mode
    if (localStorage.getItem('portfolio-theme') === 'light') {
        document.body.classList.add('light-theme');
        localToggleBtn.textContent = 'Dark Mode';
    } else {
        localToggleBtn.textContent = 'Light Mode';
    }

    // Listen for clicks to switch classes and save settings locally
    localToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        // Enforced exact clean string swaps for the toggle view state button
        if (document.body.classList.contains('light-theme')) {
            localToggleBtn.textContent = 'Dark Mode';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            localToggleBtn.textContent = 'Light Mode';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });
});