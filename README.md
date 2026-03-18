# SkillSwap — Платформа обмена навыками

**SkillSwap** — это современное веб-приложение для поиска партнеров по обмену знаниями. Проект построен на архитектуре Feature-Sliced Design (FSD) для обеспечения масштабируемости и чистоты кода.

---

## 🛠 Технологический стек

- **Core:** React 19 + TypeScript + Vite
- **State:** Redux Toolkit + Redux Persist (хранение в LocalStorage)
- **Styles:** CSS Modules + `clsx`
- **Forms:** React Hook Form + Zod
- **Quality:** ESLint + Prettier + Husky (lint-staged)

---

## 🚀 Быстрый старт

1. **Клонируйте репозиторий:**
   ```bash
   git clone [https://github.com/your-org/skill-swap.git]

2. **Перейдите в ветку разработки:**
   ```bash
   git checkout develop

3. **Установите зависимости:**
   ```bash
   npm install

4. **Запустите проект:**
   ```bash
   npm run dev


#  Мы используем методологию Feature-Sliced Design. Каждый слой имеет свои правила импорта:

app/ — инициализация приложения (провайдеры, стили, роутер).

pages/ — композиция виджетов в готовые страницы.

widgets/ — крупные блоки (Header, Footer, SkillList).

features/ — бизнес-логика (Auth, Search, CreateExchange).

entities/ — бизнес-сущности (User, Skill, Notification).

shared/ — переиспользуемый UI-kit, API и хелперы.

# Правила работы с Git
Ветки:
main — только продакшен-код.!!!

develop — основная рабочая ветка. Прямые коммиты запрещены!

Именование веток:
Создавайте ветку от develop в формате: <тип>/<описание>

feature/add-login-form

fix/header-mobile-padding

refactor/api-service

chore/update-deps

# Процесс:
git pull origin develop (перед началом работы).

Создаете ветку, делаете задачу.

Открываете Pull Request (PR) в ветку develop.

Ждете Review от Тимлида.

# UI-Kit и стили
Все базовые цвета, шрифты и отступы описаны в src/app/styles/variables.css.
При верстке используйте CSS-переменные:

color: var(--color-accent);

font-family: var(--font-header);


# Качество кода

Проверить линтером вручную: npm run lint

Отформатировать код: npm run format (Prettier)
