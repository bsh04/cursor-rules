# Правила проекта WarpRef Backend

Набор правил для AI-ассистента Cursor, описывающих стандарты кода и архитектуру проекта.

## Список правил

### 1. **general-standards.mdc** (Always Apply)
- SOLID принципы
- Обработка ошибок
- Именование
- Типизация

### 2. **nestjs-patterns.mdc** (TypeScript файлы)
- Модульная архитектура
- Dependency Injection
- Guards, Decorators, Controllers
- Порядок роутов и action-эндпоинты (`/:id/action`)
- Регистрация пермишенов

### 3. **typescript-standards.mdc** (TypeScript файлы)
- Типы и интерфейсы
- Строгая типизация
- Импорты и экспорты

### 4. **dto-validation.mdc** (DTO файлы)
- Структура DTO
- Валидация через class-validator
- Опциональные поля
- Boolean query-параметры через Transform
- Массивы объектов с ValidateNested
- Каст Json-полей Prisma

### 5. **service-patterns.mdc** (Service файлы)
- Структура сервисов
- Private/Public методы
- Разделение ответственности
- Проверка существования и уникальности

### 6. **prisma-usage.mdc** (Service/Module файлы)
- Return Models
- Транзакции
- Миграции
- Обработка ошибок Prisma
- Soft-delete через hidden (hide/show)
- Проверка связей перед удалением
- Seed с upsert

### 7. **linting-formatting.mdc** (Always Apply)
- ESLint правила
- Prettier настройки
- Команды проверки

### 8. **security.mdc** (Always Apply)
- Работа с паролями
- JWT токены
- CORS и валидация
- Авторизация и логирование

## Стек технологий

- **Backend**: NestJS 11, TypeScript 5.7
- **Database**: PostgreSQL + Prisma 6.19
- **Cache**: Redis 5.9
- **Auth**: JWT + bcrypt
- **Storage**: AWS S3
- **Validation**: class-validator, class-transformer
- **Linting**: ESLint + Prettier

## Команды

```bash
npm run lint        # Проверка ESLint
npm run format      # Форматирование Prettier
npm run build       # Сборка проекта
npm run start:dev   # Запуск в dev режиме
```
