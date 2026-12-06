const counterEl = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const saveBtn = document.getElementById('saveBtn');
const display = document.getElementById('display');
const resetBtn = document.getElementById('resetBtn');

let counter = 0;

incrementBtn.addEventListener('click', () => {
  counter += 1;
  counterEl.textContent = counter;
});

saveBtn.addEventListener('click', () => {
  if (counter === 0) return;
  display.textContent += ` ${counter} - `;
  counterEl.textContent = 0;
  counter = 0;
});

resetBtn.addEventListener('click', () => {
  counterEl.textContent = 0;
  display.textContent = 'Previous Entries: ';
  counter = 0;
});