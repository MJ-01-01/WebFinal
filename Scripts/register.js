document.querySelectorAll('.Next-Button').forEach( function(button) {
button.addEventListener("click", gotonextpage);});

document.querySelectorAll('.Back-Button').forEach( function(button) {
button.addEventListener("click", gotopreviouspage);});

let progressbar = document.getElementById('progress-bar');

function updateProgressBar(stepDiv) {
    const stepNumber = stepDiv.id.replace('step', '');
    progressbar.src = `./images/progressbar${stepNumber}.svg`;
    progressbar.alt = `progress bar step ${stepNumber}`;
}

function gotonextpage(event) {
const currentStepDiv = event.target.closest('.step');
const nextStepDiv = currentStepDiv.nextElementSibling;
        
const inputs = currentStepDiv.querySelectorAll('input[required]');
for (const input of inputs) {
    if (!input.checkValidity()) {
    input.reportValidity();
    return; 
}}

currentStepDiv.classList.remove('active');
nextStepDiv.classList.add('active');
updateProgressBar(nextStepDiv);}

function gotopreviouspage(event) {
const currentStepDiv = event.target.closest('.step');
const prevStepDiv = currentStepDiv.previousElementSibling;
currentStepDiv.classList.remove('active');
prevStepDiv.classList.add('active');
updateProgressBar(prevStepDiv);}

const eye = document.getElementById('eyes');
const passwordInput = document.getElementById('password');

eye.onclick = function() {
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        eye.src = "./images/eye-open.png";
        eye.alt = "open eye icon";
    }else{
        passwordInput.type = "password";
        eye.src = "./images/eye-close.png";
        eye.alt = "closed eye icon";
    }
};


document.getElementById('registerForm').addEventListener('submit', function(register) {
    register.preventDefault();
    
    sessionStorage.setItem('username', document.getElementById('username').value);
    sessionStorage.setItem('password', document.getElementById('password').value);
    sessionStorage.setItem('email', document.getElementById('email').value);
    window.location.href = 'login.html';
});
