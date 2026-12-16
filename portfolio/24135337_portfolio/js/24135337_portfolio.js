// CV download button this is just a cv download that pops up with the print or save option.
const cvBtn = document.getElementById('cvBtn');
if (cvBtn) {
  cvBtn.addEventListener('click', () => {
    window.print();
  });
}