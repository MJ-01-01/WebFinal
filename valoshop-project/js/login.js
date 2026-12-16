// Navbar and theme are handled by js/global.js
// Set and get all the constants from both the sessionStorage and the html input from login page. 
const actual_username = sessionStorage.getItem('username');
const actual_password = sessionStorage.getItem('password');
const actual_email = sessionStorage.getItem('email');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const eye = document.getElementById('eyes');
//show password
// toggles the visibility of the password entered by the user. When the eye icon is clicked, it changes the password input field between "password" and "text" types. 
// It also updates the eye icon image and alternative text to indicate whether the password is currently visible or hidden. same as register.
eye.onclick = function() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eye.src = "./assets/images/login/eye-open.png";
        eye.alt = "open eye icon";
    } else {
        passwordInput.type = "password";
        eye.src = "./assets/images/login/eye-close.png";
        eye.alt = "closed eye icon";
    }
};
// andles the login form submission. It prevents the default form submission, compares the entered username and password with the values stored in sessionStorage, 
// and sets isLoggedIn to true if they match. it then redirects to the catalog page. this also makes it so other function can check first if isLoggedIn is true or false
// since it is stored in  sessionStorage too.
//  otherwise, it displays an error message indicating incorrect login credentials. 
document.getElementById('loginForm').addEventListener('submit', function(login) {
    login.preventDefault();
    
    if (
    usernameInput.value === actual_username &&
    passwordInput.value === actual_password
) {
    sessionStorage.setItem('isLoggedIn', 'true');
    window.location.href = './catalog.html';
} else {
    alert("Incorrect username or password.");
}
});