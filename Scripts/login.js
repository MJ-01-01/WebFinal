const actual_username = sessionStorage.getItem('username');
const actual_password = sessionStorage.getItem('password');
const actual_email = sessionStorage.getItem('email');
const passwordInput = document.getElementById('password');
const eye = document.getElementById('eyes');

eye.onclick = function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eye.src = "./images/eye-open.png";
        eye.alt = "open eye icon";
    } else {
        passwordInput.type = "password";
        eye.src = "./images/eye-close.png";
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
    window.location.href = 'index.html';
} else {
    alert("Incorrect username or password.");
}
});