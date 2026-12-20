const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const task = input.value.trim();
  if (!task) return;

  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const text = document.createElement('span');
  text.textContent = task;
  label.append(checkbox, text);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.textContent = '削除';
  deleteButton.setAttribute('aria-label', `「${task}」を削除`);
  deleteButton.addEventListener('click', () => {
    const neighbor = item.nextElementSibling || item.previousElementSibling;
    item.remove();
    (neighbor?.querySelector('button') ?? input).focus();
  });

  item.append(label, deleteButton);
  list.append(item);

  input.value = '';
  input.focus();
});
