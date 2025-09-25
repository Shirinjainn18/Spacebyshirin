const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slider img');
const dotsContainer = document.querySelector('.dots');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let isDragging = false;

// Create dots
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dots span');

function updateSlider(index) {
  slider.style.transition = "transform 0.5s ease-in-out";
  slider.style.transform = `translateX(${-index * 100}%)`;
  dots.forEach(d => d.classList.remove('active'));
  dots[index].classList.add('active');
}

// Buttons
nextBtn.addEventListener('click', e => {
  e.preventDefault();
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider(currentIndex);
});

prevBtn.addEventListener('click', e => {
  e.preventDefault();
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider(currentIndex);
});

// Dot click
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentIndex = i;
    updateSlider(currentIndex);
  });
});

// Drag / Swipe Events
slider.addEventListener("mousedown", dragStart);
slider.addEventListener("touchstart", dragStart);

slider.addEventListener("mousemove", dragMove);
slider.addEventListener("touchmove", dragMove);

slider.addEventListener("mouseup", dragEnd);
slider.addEventListener("mouseleave", dragEnd);
slider.addEventListener("touchend", dragEnd);

function dragStart(e) {
  isDragging = true;
  startX = getPositionX(e);
  slider.style.transition = "none";
}

function dragMove(e) {
  if (!isDragging) return;
  const currentX = getPositionX(e);
  currentTranslate = prevTranslate + currentX - startX;
  slider.style.transform = `translateX(${currentTranslate}px)`;
}

function dragEnd(e) {
  if (!isDragging) return;
  isDragging = false;
  const movedBy = currentTranslate - prevTranslate;

  if (movedBy < -100 && currentIndex < slides.length - 1) {
    currentIndex++;
  }
  if (movedBy > 100 && currentIndex > 0) {
    currentIndex--;
  }

  updateSlider(currentIndex);
  prevTranslate = -currentIndex * slider.clientWidth;
}

function getPositionX(e) {
  return e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
}


// --- existing code above this stays same ---

// Trackpad / Wheel Swipe Support
// Trackpad / Wheel Swipe Support
let wheelTimeout;
slider.addEventListener("wheel", (e) => {
  // Only handle if horizontal scroll is stronger than vertical
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    e.preventDefault();
    clearTimeout(wheelTimeout);

    wheelTimeout = setTimeout(() => {
      if (e.deltaX > 50) {
        // swipe left → next slide
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider(currentIndex);
      } else if (e.deltaX < -50) {
        // swipe right → prev slide
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider(currentIndex);
      }
    }, 50);
  }
}, { passive: false });


const hamMenu = document.querySelector('.ham-menu');

const offScreenMenu = document.querySelector('.off-screen-menu');

hamMenu.addEventListener('click',() => {
    hamMenu.classList.toggle('active');
    offScreenMenu.classList.toggle('active');
} )

