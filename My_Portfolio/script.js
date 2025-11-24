const openBtn = document.getElementById('openVideoBtn');
const modal = document.getElementById('videoModal');
const closeBtn = document.querySelector('#videoModal .close-btn');
const video = document.getElementById('myVideo');

openBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
  video.play();
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  video.pause();
  video.currentTime = 0; 
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    video.pause();
    video.currentTime = 0;
  }
});

const portfolioModal = document.getElementById("modal"); // existing modal
const portfolioModalImg = document.getElementById("modal-img");
const portfolioModalCaption = document.getElementById("modal-caption");

function openPortfolioModal(img) {
  portfolioModal.style.display = "block";
  portfolioModalImg.src = img.src;
  portfolioModalCaption.textContent = img.alt;
}

function closePortfolioModal() {
  portfolioModal.style.display = "none";
}

portfolioModal.addEventListener('click', (e) => {
  if (e.target === portfolioModal) {
    closePortfolioModal();
  }
});

const normalText = document.querySelector('.typing-text .normal');
const boldText = document.querySelector('.typing-text .bold');

const fullText = [
  { normal: "Hello, ", bold: "I'm Allyah!" },
];

let currentIndex = 0;
let charIndex = 0;
let deleting = false;
let speed = 100;

function typeLoop() {
  const current = fullText[currentIndex];

  if (!deleting) {
    // typing
    if (charIndex <= current.normal.length) {
      normalText.textContent = current.normal.substring(0, charIndex);
    }
    if (charIndex > current.normal.length && charIndex - current.normal.length <= current.bold.length) {
      boldText.textContent = current.bold.substring(0, charIndex - current.normal.length);
    }

    charIndex++;

    if (charIndex > current.normal.length + current.bold.length + 10) {
      deleting = true;
      setTimeout(typeLoop, 800); // pause before deleting
      return;
    }
  } else {
    // deleting
    if (charIndex > 0) {
      if (charIndex > current.normal.length) {
        boldText.textContent = current.bold.substring(0, charIndex - current.normal.length - 1);
      } else {
        normalText.textContent = current.normal.substring(0, charIndex - 1);
      }
      charIndex--;
      setTimeout(typeLoop, speed / 2);
      return;
    } else {
      deleting = false;
      currentIndex = (currentIndex + 1) % fullText.length; // loop to next text
    }
  }

  setTimeout(typeLoop, speed);
}

window.addEventListener('DOMContentLoaded', typeLoop);

