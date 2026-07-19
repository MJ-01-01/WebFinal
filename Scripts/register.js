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

document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.setItem('isLoggedIn', 'false');
    activateNavbar();
    window.location.href = 'index.html';
});

//  progressbar
let progressbar = document.getElementById('progress-bar');
function updateProgressBar(stepDiv) {
    const stepNumber = stepDiv.id.replace('step', '');
    progressbar.src = `/images/progressbar${stepNumber}.svg`;
    progressbar.alt = `progress bar step ${stepNumber}`;
}
// next page button
function gotonextpage(event) {
const currentStepDiv = event.target.closest('.step');
const nextStepDiv = currentStepDiv.nextElementSibling;
        
const inputs = currentStepDiv.querySelectorAll('input[required]');
for (const input of inputs) {
    if (!input.checkValidity()) {
    input.reportValidity();
    return; 
}} currentStepDiv.classList.remove('active');
nextStepDiv.classList.add('active');
updateProgressBar(nextStepDiv);}
// prev page button
function gotopreviouspage(event) {
const currentStepDiv = event.target.closest('.step');
const prevStepDiv = currentStepDiv.previousElementSibling;
currentStepDiv.classList.remove('active');
prevStepDiv.classList.add('active');
updateProgressBar(prevStepDiv);}

document.querySelectorAll('.Next-Button').forEach( function(button) {
button.addEventListener("click", gotonextpage);});

document.querySelectorAll('.Back-Button').forEach( function(button) {
button.addEventListener("click", gotopreviouspage);});
// show password
const eye = document.getElementById('eyes');
const passwordInput = document.getElementById('password');

eye.onclick = function() {
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        eye.src = "/images/eye-open.png";
        eye.alt = "open eye icon";
    }else{
        passwordInput.type = "password";
        eye.src = "/images/eye-close.png";
        eye.alt = "closed eye icon";
    }
};

// register
document.getElementById('registerForm').addEventListener('submit', function(register) {
    register.preventDefault();
    
    sessionStorage.setItem('username', document.getElementById('username').value);
    sessionStorage.setItem('password', document.getElementById('password').value);
    sessionStorage.setItem('email', document.getElementById('email').value);
    window.location.href = '/Pages/login.html';
});
