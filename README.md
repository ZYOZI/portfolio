# portfolio — CRT-терминал
> 🔒 Portfolio project — view-only. No reuse without written permission. See [LICENSE](LICENSE).

>Портфолио-резюме Java-разработчика в эстетике CRT-терминала: phosphor-палитра,
scanlines, grain, японские рейки, кот, кофе, matrix и god mode.
Чистая статика: HTML + CSS + vanilla JS, без сборки и зависимостей.

## Структура

>├── index.html Main: hero, кот, стек, what next
<br>├── skills.html дерево навыков: уровни, сортировка, grep-фильтр
<br>├── projects.html карточки проектов
<br>├── contacts.html каналы связи + форма письма
<br>├── konami.html секретная страница
<br>├── css/
<br>│ ├── base.css токены, CRT-оболочка, общие компоненты
<br>│ ├── main.css главная
<br>│ ├── skills.css дерево и тулбар
<br>│ ├── projects.css карточки
<br>│ ├── contacts.css контакты и форма
<br>│ └── konami.css секретная страница
<br>└── js/
<br>├── content.js ВЕСЬ контент: навыки, проекты, контакты, фразы
<br>├── core.js общая механика: boot, вкладки, статус-бар, matrix, resume
<br>├── main.js hero, кот, кофе, бегущая строка
<br>├── skills.js дерево, сортировка, фильтр
<br>├── projects.js рендер карточек
<br>├── contacts.js каналы + форма
<br>└── konami.js глазки, warframe-рамка, typer, cake, danger

## Запуск

>- Двойной клик по `index.html` — работает локально без сервера.
>- IntelliJ IDEA: правый клик по `index.html` → Open in → Browser.
>- GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Контент

>Тексты, навыки и проценты правятся в `js/content.js`.
Уровень навыка — поле `level`: `advanced` | `mid` | `basic`.

## Пасхалки

>- `↑ ↑ ↓ ↓ ← → ← → B A` — god mode (matrix + будда).
>- Клавиши `1–6` — переключение вкладок.
>- 10 кликов по `???` на konami-странице — тот же god mode.
>- Кот гладится, кофе варится, кнопка «не нажимать» убегает.

## Workflow

>`main` — стабильная версия. Доработки — в ветках `feature/*`, `fix/*`,
`refactor/*`, коммиты в conventional-стиле, слияние через Pull Request.

## ⚖️ Лицензия и права

>Copyright © 2026 Владимир Золотов. All rights reserved.
<br><br>Этот репозиторий опубликован **исключительно как портфолио**.
<br><br>**Разрешено:** смотреть и читать код, в том числе для оценки моих навыков при найме.
<br><br>**Запрещено без моего письменного разрешения:**
>- копировать, клонировать и распространять код или ассеты;
>- использовать код или ассеты в своих проектах (включая некоммерческие);
>- изменять код и создавать производные произведения;
>- любое коммерческое использование.

>Полный текст — в файле [LICENSE](LICENSE).
Запросы на использование и коммерческое лицензирование: vovcan283@gmail.com