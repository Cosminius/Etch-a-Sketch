const container = document.querySelector('.container');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.width = '960px';            // keep 
container.style.boxSizing = 'border-box';

const button = document.querySelector('.btn');

function createGrid(perSide) {
  container.innerHTML = '';
  const total = perSide * perSide;
  const size = Math.floor(container.clientWidth / perSide);

  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i++) {
    const square = document.createElement('div');
    square.className = 'square';
    square.style.width = `${size}px`;
    square.style.height = `${size}px`;
    square.style.boxSizing = 'border-box';
    square.style.border = '1px solid black';
    frag.appendChild(square);
  }
  container.appendChild(frag);
}

container.addEventListener('mouseover', e => {
  const sq = e.target.closest('.square');
  if (!sq) return;
  sq.style.backgroundColor = 'red';
});
container.addEventListener('mouseout', e => {
  const sq = e.target.closest('.square');
  if (!sq) return;
  sq.style.backgroundColor = '';
});

createGrid(16);

button.addEventListener('click', () => {
  const raw = prompt('Enter squares per side (max 100):');
  const n = Math.min(100, Math.max(1, parseInt(raw, 10) || 0));
  if (!n) return;
  createGrid(n);
});