const bigImage = document.querySelector('.big-image');
const smallImages = document.querySelectorAll('.small-image');
const buttons = document.querySelectorAll('.button');

smallImages.forEach(smallImage => {
  smallImage.addEventListener('click', () => {
    const newSrc = smallImage.getAttribute('src');
    const currentSrc = bigImage.getAttribute('src');
    bigImage.classList.add('fade-out');
    smallImage.classList.add('fade-out');
    setTimeout(() => {
      bigImage.setAttribute('src', newSrc);
      smallImage.setAttribute('src', currentSrc);
      bigImage.classList.remove('fade-out');
      smallImage.classList.remove('fade-out');
    }, 150);
    setActiveButton(newSrc);
  });
});

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const newSrc = button.getAttribute('data-image');
    const currentSrc = bigImage.getAttribute('src');
    if (newSrc !== currentSrc) {
      bigImage.classList.add('fade-out');
      setTimeout(() => {
        bigImage.setAttribute('src', newSrc);
        bigImage.classList.remove('fade-out');
      }, 150);
      const smallImage = document.querySelector('.small-image[src="' + newSrc + '"]');
      if (smallImage) {
        smallImage.classList.add('fade-out');
        setTimeout(() => {
          const oldSrc = smallImage.getAttribute('src');
          smallImage.setAttribute('src', currentSrc);
          smallImage.classList.remove('fade-out');
          button.setAttribute('data-image', oldSrc);
        }, 150);
      }
      setActiveButton(newSrc);
    }
  });
});

bigImage.addEventListener('click', () => {
  const currentSrc = bigImage.getAttribute('src');
  const smallImage = document.querySelector('.small-image[src="' + currentSrc + '"]');
  if (smallImage) {
    const newSrc = smallImage.getAttribute('src');
    bigImage.classList.add('fade-out');
    smallImage.classList.add('fade-out');
    setTimeout(() => {
      smallImage.setAttribute('src', currentSrc);
      bigImage.setAttribute('src', newSrc);
      bigImage.classList.remove('fade-out');
      smallImage.classList.remove('fade-out');
    }, 150);
    buttons.forEach(button => {
      if (button.getAttribute('data-image') === currentSrc) {
        button.setAttribute('data-image', newSrc);
        button.classList.add('active');
      } else if (button.getAttribute('data-image') === newSrc) {
        button.setAttribute('data-image', currentSrc);
        button.classList.remove('active');
      }
    });
  }
});

function setActiveButton(imageSrc) {
  buttons.forEach(button => {
    if (button.getAttribute('data-image') === imageSrc) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}