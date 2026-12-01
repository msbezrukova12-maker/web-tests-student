# UI-тесты Testboard

Учебный проект школы QA Авито на JavaScript и Playwright Test.

Практика по архитектуре: Page Object, проверка пустой формы входа и вход через API с проверкой email в профиле.

## Подготовка

Требуется Node.js 22.15 или новее.

```bash
git clone https://github.com/msbezrukova12-maker/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
cp .env.example .env
```

В локальном .env укажите email и пароль своего учебного аккаунта Testboard:

```dotenv
BASE_URL=https://testboard.avito.com
E2E_USER_EMAIL=
E2E_USER_PASSWORD=
```

Для гостевого теста аккаунт не нужен. Файл .env исключён из Git.

## Структура

- pages — Page Object: локаторы и действия со страницами.
- helpers/auth.js — авторизация через API и запись сессии в браузере.
- fixtures/auth.fixture.js — фикстура authedPage.
- configs/environment.js — адрес сайта и данные аккаунта.
- tests/practice/login.spec.js — два независимых теста и проверки результата.

## Запуск

```bash
npm test -- tests/practice -g 'пустая форма'
npm test -- tests/practice -g 'вход через API'
npm test -- tests/practice
npm test -- tests/practice --repeat-each=3
npm run report
```

Для запуска с видимым браузером добавьте --headed, для отладки — --debug.

## Материалы курса

- [Первая практика](docs/01-first-test.md)
- [Практика по архитектуре](docs/02-architecture.md)
- [Лабораторная работа](docs/03-laboratory.md)
- [Ссылка на форк](https://github.com/msbezrukova12-maker/web-tests-student)
- [Таблица практики](https://docs.google.com/spreadsheets/d/1QeXAQbh66k6lQUK_89-IaOyZE16-TndbszdNvIy-VGA/edit?gid=0#gid=0)
