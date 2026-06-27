const allowedExpression = /^[0-9+\-*/().\s]+$/;

export function calculateExpression(expression) {
  const normalized = String(expression || '').trim().replace(/,/g, '.');

  if (!normalized) {
    throw new Error('Введите выражение');
  }

  if (!allowedExpression.test(normalized)) {
    throw new Error('Выражение содержит недопустимые символы');
  }

  if (/\/\s*0(\.0+)?(?![0-9.])/.test(normalized)) {
    throw new Error('Деление на ноль невозможно');
  }

  const result = Function(`"use strict"; return (${normalized});`)();

  if (!Number.isFinite(result)) {
    throw new Error('Некорректный результат вычисления');
  }

  return Number.parseFloat(result.toFixed(8)).toString();
}
