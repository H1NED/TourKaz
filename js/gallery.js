document.addEventListener("DOMContentLoaded", function() {
  const nextBtn = document.querySelector('.next-btn');
  const prevBtn = document.querySelector('.previous-btn');
  nextBtn.addEventListener('click', function() {
    const currentCard = document.querySelector('.modal-img .curry');
    const cards = document.querySelectorAll('.modal-img img');
    let currentCardIndex = Array.from(cards).indexOf(currentCard);
    let nextCardIndex = (currentCardIndex + 1) % cards.length;
    let nextCard = cards[nextCardIndex];
    currentCard.classList.remove('curry');
    nextCard.classList.add('curry');
  });

  prevBtn.addEventListener('click', function() {
    const currentCard = document.querySelector('.modal-img .curry');
    const cards = document.querySelectorAll('.modal-img img');
    let currentCardIndex = Array.from(cards).indexOf(currentCard);
    let prevCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
    let prevCard = cards[prevCardIndex];
    currentCard.classList.remove('curry');
    prevCard.classList.add('curry');
  });
});

function showImg(id_img) {
  var img = "#" + id_img;
  document.querySelector(img).classList.add('curry');
};

$(document).ready(function() {
  $('.gallery__btn').click(function() {
    $('.gallery-open').addClass('open');
    $('.overlay').addClass('open');
  });
  $('.overlay, .close-img').click(function() {
    $('.gallery-open').removeClass('open');
    $('.modal-img img').removeClass('curry');
    $('.overlay').removeClass('open');
  });
});