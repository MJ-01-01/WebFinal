document.addEventListener('DOMContentLoaded', function () { // Wait for the DOM to be fully loaded before running any code


    const cvBtn = document.getElementById('cvBtn');  // Find the CV button element by its ID

    // Only add the event listener if the button exists
    if (cvBtn) {


        cvBtn.addEventListener('click', function (e) {     // Listen for click events on the CV button


            e.preventDefault();                 // Prevent the default link behavior (scrolling to top)

            // Open the browser's print dialog
            // This applies print.css styles automatically
            window.print();
        });
    }

});