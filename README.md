# HTML Calculator with JS + Database

[![Maintainability](https://api.codeclimate.com/v1/badges/PASTE_YOUR_BADGE_ID/maintainability)](https://codeclimate.com/github/YOUR_USERNAME/hexlet-calculator-practice/maintainability)

Учебный проект для практики.

За основу выбран проект из каталога practical-tutorials/project-based-learning: **Build an HTML Calculator with JS**.
Проект доработан до полноценного веб-приложения: frontend-калькулятор работает через backend API и сохраняет историю вычислений в SQLite.

## Ссылки

- Выбранный проект: https://github.com/practical-tutorials/project-based-learning
- GitHub-репозиторий: https://github.com/leanar1/calculator
- Деплой: https://YOUR_DEPLOY_URL

## Возможности

- ввод математического выражения;
- сложение, вычитание, умножение и деление;
- поддержка десятичных чисел;
- очистка поля ввода;
- удаление последнего символа;
- обработка ошибок, включая деление на ноль;
- сохранение истории вычислений в базе данных;
- просмотр истории вычислений;
- очистка истории;
- REST API для работы с историей.

## Стек технологий

Frontend:

- HTML5;
- CSS3;
- JavaScript.

Backend:

- Node.js;
- Express.js.

Database:

- SQLite;
- better-sqlite3.

Безопасность:

- helmet;
- ограничение размера JSON-запроса;
- проверка допустимых символов выражения;
- запрет некорректных вычислений.

## Структура проекта

```text
hexlet-calculator-practice/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── src/
│   ├── calculator.js
│   ├── db.js
│   └── server.js
├── docs/
│   └── erd.md
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Запуск локально

```bash
git clone https://github.com/YOUR_USERNAME/hexlet-calculator-practice.git
cd hexlet-calculator-practice
npm install
cp .env.example .env
npm start
```

После запуска приложение будет доступно по адресу:

```text
http://localhost:3000
```

## API

### GET /api/health

Проверка состояния сервера.

### GET /api/calculations

Возвращает последние 30 записей истории вычислений.

### POST /api/calculations

Создает новое вычисление и сохраняет его в базу данных.

Пример тела запроса:

```json
{
  "expression": "10+5*2"
}
```

### DELETE /api/calculations

Очищает историю вычислений пользователя guest.

## База данных

В проекте используются таблицы:

- `users` — пользователь приложения;
- `settings` — настройки пользователя;
- `calculations` — история вычислений.

ERD находится в файле `docs/erd.md`.

## Демонстрация

В демо нужно показать:

1. открытие сайта;
2. выполнение нескольких вычислений;
3. сохранение записей в истории;
4. удаление последнего символа;
5. очистку поля ввода;
6. ошибку деления на ноль;
7. очистку истории.
