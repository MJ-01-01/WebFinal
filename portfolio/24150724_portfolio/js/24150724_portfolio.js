// 24150724_portfolio.js
// Simulated CV download: since no PDF exists yet, the "Download CV" button
// opens the browser's print dialog styled by 24150724_print.css, so the
// visitor can save the portfolio itself as a PDF "CV".
const cvBtn = document.getElementById('cvBtn');
if (cvBtn) {
  cvBtn.addEventListener('click', () => {
    window.print();
  });
}