// ======= Mobile nav toggle (Flexbox header helper) =======
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// ======= Form Validation =======
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formStatus = document.getElementById('formStatus');

const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i; // simple + robust enough for UI validation

function setError(el, msgEl, msg) {
  msgEl.textContent = msg;
  el.setAttribute('aria-invalid', 'true');
  el.classList.add('input-error');
}

function clearError(el, msgEl) {
  msgEl.textContent = '';
  el.removeAttribute('aria-invalid');
  el.classList.remove('input-error');
}

function validateName() {
  const value = nameInput.value.trim();
  if (!value) {
    setError(nameInput, nameError, 'Name is required.');
    return false;
  }
  clearError(nameInput, nameError);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    setError(emailInput, emailError, 'Email is required.');
    return false;
  }
  if (!emailPattern.test(value)) {
    setError(emailInput, emailError, 'Please enter a valid email address.');
    return false;
  }
  clearError(emailInput, emailError);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value.length < 10) {
    setError(messageInput, messageError, 'Message should be at least 10 characters.');
    return false;
  }
  clearError(messageInput, messageError);
  return true;
}

// Revalidate on input
[nameInput, emailInput, messageInput].forEach((el) => {
  el.addEventListener('input', () => {
    if (el === nameInput) validateName();
    if (el === emailInput) validateEmail();
    if (el === messageInput) validateMessage();
  });
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = [validateName(), validateEmail(), validateMessage()].every(Boolean);
  if (!ok) return;

  // Simulate success
  formStatus.textContent = 'Thanks! Your message has been sent.';
  form.reset();
  // Clear any previous errors
  [nameError, emailError, messageError].forEach((n) => (n.textContent = ''));
});

// ======= To-Do List (DOM manipulation) =======
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const clearCompletedBtn = document.getElementById('clearCompleted');
const clearAllBtn = document.getElementById('clearAll');

// Load/save to localStorage
const STORAGE_KEY = 'demo.todos.v1';
function saveTodos() {
  const data = [...todoList.querySelectorAll('.todo-item')].map((li) => ({
    text: li.querySelector('.todo-text').textContent,
    done: li.querySelector('input[type="checkbox"]').checked,
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const items = JSON.parse(raw);
    items.forEach(({ text, done }) => addTodo(text, done));
  } catch {}
}

function addTodo(text, done = false) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const li = document.createElement('li');
  li.className = 'todo-item';

  const chk = document.createElement('input');
  chk.type = 'checkbox';
  chk.checked = done;

  const span = document.createElement('span');
  span.className = 'todo-text' + (done ? ' done' : '');
  span.textContent = trimmed;

  const del = document.createElement('button');
  del.className = 'btn btn-ghost';
  del.type = 'button';
  del.title = 'Delete';
  del.textContent = '✕';

  chk.addEventListener('change', () => {
    span.classList.toggle('done', chk.checked);
    saveTodos();
  });
  del.addEventListener('click', () => {
    li.remove();
    saveTodos();
  });

  li.append(chk, span, del);
  todoList.appendChild(li);
  saveTodos();
}

todoForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = '';
  todoInput.focus();
});

clearCompletedBtn?.addEventListener('click', () => {
  [...todoList.children].forEach((li) => {
    if (li.querySelector('input[type="checkbox"]').checked) li.remove();
  });
  saveTodos();
});

clearAllBtn?.addEventListener('click', () => {
  todoList.innerHTML = '';
  saveTodos();
});

loadTodos();