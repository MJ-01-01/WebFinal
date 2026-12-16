// Navbar and theme are handled by js/global.js

//  progressbar
// It works by grabbing the SVG image with a proper filenamem sequence of step#, the linear fill bar underneath it, and its track wrapper it basically increment by 33.33 each page.
let progressbar = document.getElementById('progress-bar');
let progressFill = document.getElementById('progress-fill');
let progressTrack = document.getElementById('progress-track');
const totalSteps = 3;
function updateProgressBar(stepDiv) {
    const stepNumber = stepDiv.id.replace('step', '');
    progressbar.src = `./assets/images/login/progressbar${stepNumber}.svg`;
    progressbar.alt = `progress bar step ${stepNumber}`;

    const pct = Math.round((stepNumber / totalSteps) * 100);
    progressFill.style.width = pct + '%';
    progressTrack.setAttribute('aria-valuenow', pct);
}
// next page button
// This validates the current step's required inputs before allowing the user to move forward this.
// it happens by moving the active class to the next step and removing it from the current one
function gotonextpage(event) {
    const currentStepDiv = event.target.closest('.step');
    const nextStepDiv = currentStepDiv.nextElementSibling;

    const inputs = currentStepDiv.querySelectorAll('input[required]');
    for (const input of inputs) {
        const errorSpan = document.getElementById(`${input.id}-error`);
        if (errorSpan) errorSpan.textContent = '';

        if (!input.checkValidity()) {
            if (errorSpan) {
                errorSpan.textContent = getErrorMessage(input);
            } else {
                input.reportValidity();
            }
            return;
        }
    }
    currentStepDiv.classList.remove('active');
    nextStepDiv.classList.add('active');
    updateProgressBar(nextStepDiv);
}
// error messages
// heavily combined with nextpage as it is the error that appears if the input are either left empty or are in the wrong format.
function getErrorMessage(input) {
    if (input.validity.valueMissing) return 'This field is required.';
    if (input.id === 'email' && input.validity.typeMismatch) return 'Please enter a valid email address.';
    if (input.id === 'username' && input.validity.patternMismatch) return 'Format must be Name#Tag (3-16 letters/numbers, then # and 3-5 digits).';
    if (input.id === 'password' && input.validity.patternMismatch) return 'Password needs 8+ characters, including a letter and a number or symbol.';
    return 'Please check this field.';
}
// prev page button
// this has the same idea as the next page but this moves the active class to the previous step.
// this also doesn't need validation as going back is not a progression towards registry.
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
// this works by changing the type of the input box from password to text.
// the image also changes accordingly from closed to open.
const eye = document.getElementById('eyes');
const passwordInput = document.getElementById('password');

eye.onclick = function() {
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        eye.src = "./assets/images/login/eye-open.png";
        eye.alt = "open eye icon";
    }else{
        passwordInput.type = "password";
        eye.src = "./assets/images/login/eye-close.png";
        eye.alt = "closed eye icon";
    }
};

// register
// stores all the 3 values into the sessionStorage for loging validation later.
document.getElementById('registerForm').addEventListener('submit', function(register) {
    register.preventDefault();
    
    sessionStorage.setItem('username', document.getElementById('username').value);
    sessionStorage.setItem('password', document.getElementById('password').value);
    sessionStorage.setItem('email', document.getElementById('email').value);
    window.location.href = './login.html';
});
