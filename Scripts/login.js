function activateNavbar() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    const loggedOutAuth = document.getElementById('loggedout-auth');
    const loggedInAuth = document.getElementById('loggedin-auth');

    if (isLoggedIn) {
        loggedOutAuth.classList.remove('offline');
        loggedInAuth.classList.add('offline');
    } else {
        loggedInAuth.classList.remove('offline');
        loggedOutAuth.classList.add('offline');
    }
}
document.addEventListener('DOMContentLoaded', activateNavbar);
//same as function() just more concise
document.getElementById('logoutBtn').addEventListener('click', () => { 
    sessionStorage.setItem('isLoggedIn', 'false');
    activateNavbar();
    window.location.href = 'index.html';
});

const actual_username = sessionStorage.getItem('username');
const actual_password = sessionStorage.getItem('password');
const actual_email = sessionStorage.getItem('email');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const eye = document.getElementById('eyes');

eye.onclick = function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eye.src = "/images/eye-open.png";
        eye.alt = "open eye icon";
    } else {
        passwordInput.type = "password";
        eye.src = "/images/eye-close.png";
        eye.alt = "closed eye icon";
    }
};

document.getElementById('loginForm').addEventListener('submit', function(login) {
    login.preventDefault();
    
    if (
    usernameInput.value === actual_username &&
    passwordInput.value === actual_password
) {
    sessionStorage.setItem('isLoggedIn', 'true');
    window.location.href = '/Pages/index.html';
} else {
    alert("Incorrect username or password.");
}
});