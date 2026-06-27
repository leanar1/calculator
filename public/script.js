const expressionElement = document.querySelector('#expression');
const messageElement = document.querySelector('#message');
const historyList = document.querySelector('#historyList');
const emptyHistory = document.querySelector('#emptyHistory');
const clearHistoryButton = document.querySelector('#clearHistory');
const buttons = document.querySelectorAll('.btn');

let expression = '';
let justCalculated = false;

function updateDisplay(message = 'Введите выражение', isError = false) {
  expressionElement.textContent = expression || '0';
  messageElement.textContent = message;
  messageElement.classList.toggle('error', isError);
}

function addValue(value) {
  if (justCalculated && /[0-9.]/.test(value)) {
    expression = '';
  }

  expression += value;
  justCalculated = false;
  updateDisplay();
}

function clearInput() {
  expression = '';
  justCalculated = false;
  updateDisplay('Поле очищено');
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay('Последний символ удалён');
}

async function loadHistory() {
  const response = await fetch('/api/calculations');
  const items = await response.json();

  historyList.innerHTML = '';
  emptyHistory.style.display = items.length ? 'none' : 'block';

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'history-item';

    const statusClass = item.status === 'error' ? 'status-error' : '';
    const text = item.status === 'error'
      ? `${item.expression || 'пустой ввод'} → ${item.error_message}`
      : `${item.expression} = ${item.result}`;

    li.innerHTML = `
      <div class="history-expression ${statusClass}">${text}</div>
      <div class="history-meta">
        <span>${item.status}</span>
        <span>${new Date(item.created_at).toLocaleString('ru-RU')}</span>
      </div>
    `;

    historyList.append(li);
  });
}

async function calculate() {
  const currentExpression = expression;

  try {
    const response = await fetch('/api/calculations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expression: currentExpression })
    });

    const data = await response.json();

    if (!response.ok) {
      updateDisplay(data.error_message || 'Ошибка вычисления', true);
      await loadHistory();
      return;
    }

    expression = data.result;
    justCalculated = true;
    updateDisplay(`${currentExpression} = ${data.result}`);
    await loadHistory();
  } catch (error) {
    updateDisplay('Сервер недоступен', true);
  }
}

async function clearHistory() {
  await fetch('/api/calculations', { method: 'DELETE' });
  await loadHistory();
  updateDisplay('История очищена');
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value) addValue(value);
    if (action === 'clear') clearInput();
    if (action === 'backspace') backspace();
    if (action === 'calculate') calculate();
  });
});

window.addEventListener('keydown', (event) => {
  if (/^[0-9+\-*/.]$/.test(event.key)) addValue(event.key);
  if (event.key === 'Enter') calculate();
  if (event.key === 'Backspace') backspace();
  if (event.key === 'Escape') clearInput();
});

clearHistoryButton.addEventListener('click', clearHistory);
loadHistory();
updateDisplay();
