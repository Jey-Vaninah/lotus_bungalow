
const hero = document.querySelector('#hero-bg');

if (hero) {
  const colors = ['#f33cfc', '#74bc44'];
  const SQUARES = 800;

  for (let i = 0; i < SQUARES; i++) {
    const square = document.createElement('div');
    square.classList.add('square');

    square.addEventListener('mouseenter', () => {
      square.style.background =
        colors[Math.floor(Math.random() * colors.length)];
    });

    square.addEventListener('mouseleave', () => {
      square.style.background = 'transparent';
    });

    hero.appendChild(square);
  }
}
