const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const storageKey = 'todo-app.tasks';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(task =>
      typeof task?.text === 'string' && task.text.trim() &&
      typeof task.completed === 'boolean'
    );
  } catch (error) {
    console.warn('タスクを読み込めませんでした。', error);
    return [];
  }
}

const tasks = loadTasks();

function saveTasks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.warn('タスクを保存できませんでした。', error);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const task = { text, completed: false };
  tasks.push(task);
  renderTask(task);
  saveTasks();

  input.value = '';
  input.focus();
});

function renderTask(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', () => {
    task.completed = checkbox.checked;
    saveTasks();
  });
  const text = document.createElement('span');
  text.textContent = task.text;
  label.append(checkbox, text);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.textContent = '削除';
  deleteButton.setAttribute('aria-label', `「${task.text}」を削除`);
  deleteButton.addEventListener('click', () => {
    const neighbor = item.nextElementSibling || item.previousElementSibling;
    tasks.splice(tasks.indexOf(task), 1);
    saveTasks();
    item.remove();
    (neighbor?.querySelector('button') ?? input).focus();
  });

  item.append(label, deleteButton);
  list.append(item);
}

tasks.forEach(renderTask);
