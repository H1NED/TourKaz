// HEADER

document.addEventListener("DOMContentLoaded", function() {
  const burgerMenu = document.querySelector('.burger-menu');
  const overlay = document.querySelector('.overlay');
  const close = document.querySelector('.close');
  const openMenu = document.querySelector('.open-menu');
  const header = document.querySelector('.header');
  let prevScroll = 0;
  let lastShowPos = 0;

  burgerMenu.addEventListener('click', function(e) {
    e.preventDefault();
    openMenu.classList.add('open-menu__open');
    overlay.classList.add('block');
  });

  overlay.addEventListener('click', closeMenu);
  close.addEventListener('click', closeMenu);

  function closeMenu() {
    openMenu.classList.remove('open-menu__open');
    overlay.classList.remove('block');
  }
  

  window.addEventListener("scroll", function() {
    const scrolled = window.pageYOffset;
  
    if (scrolled > 70) {
      if (scrolled > prevScroll) {
        header.classList.add('header-out');
        lastShowPos = scrolled;
      } else if (scrolled <= lastShowPos - 50) {
        header.classList.remove('header-out');
        header.classList.add('header-fixed');
      }
    } else {
      header.classList.remove('header-fixed');
      header.classList.remove('header-out');
    }
    
    prevScroll = scrolled;
  });
});


// LOCATION

function updateMainButton(city) {
  var mainButton = document.getElementById('headerLocationMainButton');
  mainButton.textContent = city;
  localStorage.setItem('selectedCity', city);
}

document.getElementById('headerLocationMainButton').addEventListener('click', function() {
  var popup = document.getElementById('hedaerLocationPopup');
  popup.style.display = 'flex';
});

var cityButtons = document.getElementsByClassName('cityButton');

for (var i = 0; i < cityButtons.length; i++) {
  cityButtons[i].addEventListener('click', function() {
      var cityName = this.textContent;
      updateMainButton(cityName);
      var popup = document.getElementById('hedaerLocationPopup');
      popup.style.display = 'none';
  });
}

window.addEventListener('load', function() {
  var selectedCity = localStorage.getItem('selectedCity');
  if (selectedCity) {
      updateMainButton(selectedCity);
  }
});