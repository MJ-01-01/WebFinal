/* Valoshop Shared System Layer - Persistent Authentication & Theme Toggle Script Engine */

// Sync function mapping memory credentials flags down to dynamic navigation bar display properties
function syncGlobalNavbar() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const loggedOutAuth = document.getElementById('loggedout-auth');
    const loggedInAuth = document.getElementById('loggedin-auth');

    if (loggedOutAuth && loggedInAuth) {
        // Toggle view track configurations based on structural evaluation parameters
        if (isLoggedIn) {
            loggedOutAuth.style.display = 'none';
            loggedInAuth.style.display = 'flex';
        } else {
            loggedOutAuth.style.display = 'flex';
            loggedInAuth.style.display = 'none';
        }
    }
}

// Central Page DOM parsing initializer tree loops
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Synchronize navigation authorization view block segments
    syncGlobalNavbar();

    // 2. Stable Theme Preference Toggle Controller Engine Module
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        // Intercept caching history variables straight out from local memory map
        const savedTheme = localStorage.getItem('valo-theme') || 'dark';
        
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
            themeToggleBtn.textContent = '☀️';
        } else {
            document.body.classList.remove('light-theme');
            themeToggleBtn.textContent = '🌙';
        }

        // Click interaction event dispatcher loops updating active stylesheet class names tokens
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isActiveLight = document.body.classList.contains('light-theme');
            
            localStorage.setItem('valo-theme', isActiveLight ? 'light' : 'dark');
            themeToggleBtn.textContent = isActiveLight ? '☀️' : '🌙';
        });
    }

    // 3. User Authentication Exit Command Flush Pipeline Pipeline
    const logoutActionBtn = document.getElementById('logoutBtn');
    if (logoutActionBtn) {
        logoutActionBtn.addEventListener('click', () => {
            sessionStorage.setItem('isLoggedIn', 'false');
            // Flush active session memory allocations records and pull redirect to index view
            window.location.href = './index.html';
        });
    }
});