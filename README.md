# Grocery Store

Демонстрационное frontend-приложение интернет-магазина,
реализованное с использованием архитектурной методологии
[Feature-Sliced Design (FSD)](https://feature-sliced.design/ru/).

Проект демонстрирует подходы к организации frontend-архитектуры,
управлению состоянием, оптимизации рендеринга и автоматизированному
тестированию.

## Функциональность

- Каталог товаров с фильтрацией по категориям.
- Добавление товаров в корзину и управление их количеством.
- Оформление заказа.
- Обработка состояний загрузки и ошибок API.
- Mock REST API с имитацией сетевых задержек.

## Скриншоты

### Каталог товаров

![Каталог товаров](docs/screenshots/catalog.webp)

### Корзина и оформление заказа

![Корзина](docs/screenshots/cart.webp)

## Технологический стек

- React 19
- TypeScript
- Vite 8
- React Router 7
- TanStack Query
- Zustand 5
- Immer
- Ant Design 6
- SCSS
- JSON Server
- Vitest, React Testing Library
- ESLint, Prettier
- GitHub Actions

## Архитектура и инженерные решения

- Организация приложения по методологии Feature-Sliced Design.
- Разделение серверного и клиентского состояния:
  TanStack Query для работы с API, Zustand для состояния корзины.
- Селективные подписки на Zustand-хранилище для сокращения
  лишних рендеров компонентов.
- Разделение бизнес-логики и представления.
- Типизированные контракты API и обработка HTTP-ошибок.
- Доступность интерактивных элементов.
- Unit-тесты бизнес-логики и интеграционные тесты
  пользовательских сценариев.
- Автоматическая проверка качества кода через GitHub Actions.

## Локальный запуск

### Требования

- Node.js 26
- npm

Для управления версиями Node.js можно использовать
[nvm](https://github.com/nvm-sh/nvm).

### Установка и запуск

```bash
nvm install 26
nvm use 26

npm ci
cp db.json.default db.json
npm run demo
```

После запуска доступны:

- Frontend: http://localhost:5173
- Mock API: http://localhost:3001

### Конфигурация

По умолчанию приложение использует локальный Mock API.

Для изменения адреса API необходимо создать файл `.env.local`
на основе `.env.example`:

```bash
cp .env.example .env.local
```

Переменная `VITE_API_URL` определяет базовый адрес API.

## Проверка качества кода

```bash
npm run lint
npm run test
npm run build
```

Запуск тестов в режиме наблюдения:

```bash
npm run test:watch
```

Все основные проверки автоматически выполняются в GitHub Actions
при push и pull request.
