// Array containing the customer testimonial dataset items for our sliding reviews block
const reviews = [
    {
        name: "Daemon",
        review: "\"Very good page nice competitions no scam thanks Valoshop!\""
    },
    {
        name: "Kevin",
        review: "\"So nice page u can buy all skins u want in good price. Support is the best in the net they are responding in a few seconds.\""
    },
    {
        name: "Emily",
        review: "\"Highly recommend Valoshop for Valorant players.\""
    },
    {
        name: "mateusz",
        review: "\"Legit, 100% work :)\""
    },
    {
        name: "Damian22",
        review: "\"Awesome store full of beautiful skins. Support is also very good. Help is so fast!\""
    },
    {
        name: "Din",
        review: "\"VALOSHOP super srona 😍\""
    }
];

// Tracker variable for our slider layout state index
let current = 0;

// Capturing layout field pins from DOM tree indices
const customerName = document.getElementById("customerName");
const customerReview = document.getElementById("customerReview");
const sliderDots = document.getElementById("sliderDots");

// Dynamic factory loop structure generating button markers for our reviews array
function renderDots() {
    reviews.forEach(function (review, index) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot" + (index === current ? " active" : "");
        dot.setAttribute("aria-label", "Show review from " + review.name);
        
        // Triggers the glide function when users manually choose indicator markers
        dot.addEventListener("click", function () {
            goToReview(index);
        });
        sliderDots.appendChild(dot);
    });
}

// Function managing the active display updates across field selections
function updateSlide() {
    customerName.textContent = reviews[current].name;
    customerReview.textContent = reviews[current].review;

    // Synchronizes the indicator highlights to match the current slide position tracking track
    var dots = sliderDots.querySelectorAll(".dot");
    dots.forEach(function (dot, index) {
        dot.classList.toggle("active", index === current);
    });
}

// Processing cycle looping across arrays bounds
function changeReview() {
    current++;
    if (current >= reviews.length) {
        current = 0;
    }
    updateSlide();
}

// Automatic transition looping execution tracker
let sliderTimer = setInterval(changeReview, 4000);

// Selection fallback interceptor managing clock resets on active user clicks
function goToReview(index) {
    current = index;
    updateSlide();

    clearInterval(sliderTimer);
    sliderTimer = setInterval(changeReview, 4000);
}

// Run indicator rendering execution on startup sequence
renderDots();