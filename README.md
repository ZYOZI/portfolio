# portfolio — CRT-терминал

Портфолио-резюме Java-разработчика в эстетике CRT-терминала: phosphor-палитра,
scanlines, grain, японские рейки, кот, кофе, matrix и god mode.
Чистая статика: HTML + CSS + vanilla JS, без сборки и зависимостей.

## Структура

├── index.html Main: hero, кот, стек, what next

├── about.html about.java + git log --career

├── skills.html дерево навыков: уровни, сортировка, grep-фильтр

├── projects.html карточки проектов

├── contacts.html каналы связи + форма письма

├── konami.html секретная страница

├── css/

│ ├── base.css токены, CRT-оболочка, общие компоненты

│ ├── main.css главная

│ ├── skills.css дерево и тулбар

│ ├── projects.css карточки

│ ├── contacts.css контакты и форма

│ └── konami.css секретная страница

└── js/

├── content.js ВЕСЬ контент: навыки, проекты, контакты, фразы

├── core.js общая механика: boot, вкладки, статус-бар, matrix, resume

├── main.js hero, кот, кофе, бегущая строка

├── skills.js дерево, сортировка, фильтр

├── projects.js рендер карточек

├── contacts.js каналы + форма

└── konami.js глазки, warframe-рамка, typer, cake, danger

## Запуск

- Двойной клик по `index.html` — работает локально без сервера.
- IntelliJ IDEA: правый клик по `index.html` → Open in → Browser.
- GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Контент

Тексты, навыки и проценты правятся в `js/content.js`.
Уровень навыка — поле `level`: `advanced` | `mid` | `basic`.

## Пасхалки

- `↑ ↑ ↓ ↓ ← → ← → B A` — god mode (matrix + будда).
- Клавиши `1–6` — переключение вкладок.
- 10 кликов по `???` на konami-странице — тот же god mode.
- Кот гладится, кофе варится, кнопка «не нажимать» убегает.

## Workflow

`main` — стабильная версия. Доработки — в ветках `feature/*`, `fix/*`,
`refactor/*`, коммиты в conventional-стиле, слияние через Pull Request.