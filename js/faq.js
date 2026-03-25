document.addEventListener("DOMContentLoaded", function() {
    const faqBtns = document.querySelectorAll('.faq-list__btn');
    faqBtns.forEach(function(faqBtn) {
      faqBtn.addEventListener('click', function() {
        const bottom = this.parentNode.parentNode.querySelector('.faq-list__bottom');
        const item = this.parentNode.parentNode.parentNode;
        const plus = this.parentNode.querySelector('.faq-list__plus');
        bottom.classList.toggle('block');
        item.classList.toggle('faq-list__item-active');
        plus.classList.toggle('faq-list__plus-active');
      });
    });
});