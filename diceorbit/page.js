// 모선 이름
const ship = document.getElementById('ship');
ship.addEventListener('input', () => {
  const name = ship.value.trim() || ship.defaultValue;
  document.querySelectorAll('[data-ship]').forEach(el => { el.textContent = name; });
});

// 주사위 체험: 게임처럼 세 개로 족보를 만든다
function hand(values) {
  const [a, b, c] = [...values].sort((x, y) => x - y);
  if (a === c) return 'TRIPLE';
  if (b === a + 1 && c === b + 1) return 'STRAIGHT';
  return a === b || b === c ? 'PAIR' : '';
}
console.assert(hand([4, 4, 4]) === 'TRIPLE' && hand([3, 1, 2]) === 'STRAIGHT' && hand([5, 2, 5]) === 'PAIR' && hand([1, 3, 4]) === '', 'hand()');

const PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const table = document.getElementById('dice'), values = [2, 5, 5];
const dice = values.map((_, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.addEventListener('click', () => roll([i]));
  table.querySelector('.dice').append(b);
  return b;
});
function show() {
  dice.forEach((b, i) => {
    b.innerHTML = Array.from({ length: 9 }, (_, n) => PIPS[values[i] - 1].includes(n) ? '<i class="on"></i>' : '<i></i>').join('');
    b.setAttribute('aria-label', `${table.dataset.die} ${i + 1}: ${values[i]}, ${table.dataset.re}`);
  });
  const name = hand(values), out = table.querySelector('.hand');
  out.textContent = name || table.dataset.none;
  table.classList.toggle('made', !!name);
}
function roll(which) {
  which.forEach(i => {
    values[i] = 1 + Math.floor(Math.random() * 6);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) dice[i].animate([{ transform: 'rotate(-180deg) scale(.8)' }, { transform: 'none' }], { duration: 300, easing: 'steps(6)' });
  });
  show();
}
table.querySelector(':scope > button').addEventListener('click', () => roll([0, 1, 2]));
show();
