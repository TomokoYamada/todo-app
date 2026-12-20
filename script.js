const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const task = input.value.trim();
  if (!task) return;

  const item = document.createElement('li');
  item.textContent = task;
  list.append(item);

  input.value = '';
  input.focus();
});
