/* ═════════════════════════════════════════════════════════════
   ВЕСЬ ТЕКСТ САЙТА — ЗДЕСЬ.
   Навыки: pct — процент, level — 'advanced' | 'mid' | 'basic'.
   Контакты/проекты/проценты: если в ZyozikPartfolio.html они настоящие —
   скопируй соответствующие объекты оттуда сюда один-в-один.
   ═════════════════════════════════════════════════════════════ */
const QW = 'Qwertyqwerty qwerty q we rty qwerty.';
const Q2 = QW + ' ' + QW, Q4 = Q2 + ' ' + Q2, Q6 = Q4 + ' ' + Q2;

const LEVELS = {
    advanced: {ru: 'продвинутый', dir: 'advanced/', color: 'var(--ph)'},
    mid: {ru: 'средний', dir: 'mid/', color: 'var(--blue)'},
    basic: {ru: 'базовый', dir: 'basic/', color: 'var(--violet)'}
};

const CONTENT = {
    name: 'Владимир Золотов',
    role: 'Java Developer',
    about: {
        t1: 'Владимир Золотов',
        t2: 'Java Developer',
        experience: 'Ростелеком, май 2022 — июнь 2026 · 4 года 2 месяца',
        text: 'Четыре года в бэкенде Ростелекома: микросервисы для Wink, ВК Tech, РСХБ, Газпрома и Банка Авангард. Проектировал REST API и описывал контракты в OpenAPI. Ускорил два процесса на 80%, ключевые endpoints на 5–20%, сократил техдолг на 20% и перевёл два модуля на Spring Boot. Делаю Code Review и считаю документацию частью работы.',
        now: 'Создаю игру, бота, улучшаю сайт портфолио и пью кофе'
    },
    heroTagline: '// код, кофе и кот — три опоры этого терминала',
    contacts: {telegram: '@qwerty', email: 'qwerty@example.com', github: 'github.com/qwerty'},
    skills: {
        /* ── продвинутый ── */
        java: {
            label: 'Java',
            level: 'advanced',
            pct: 92,
            desc: 'Основной язык: коллекции, дженерики, многопоточность, JVM.'
        },
        javase: {
            label: 'Java SE',
            level: 'advanced',
            pct: 90,
            desc: 'Стандартная библиотека: io/nio, time, concurrency.'
        },
        streamapi: {
            label: 'Stream API',
            level: 'advanced',
            pct: 82,
            desc: 'Функциональная обработка коллекций: map/filter/reduce, parallel.'
        },
        spring: {
            label: 'Spring Boot 3 (Core, Data, Security)',
            level: 'advanced',
            pct: 88,
            desc: 'Core, Data, Security. Автоконфигурация, стартеры, production-ready сервисы.'
        },
        jdbc: {
            label: 'JDBC',
            level: 'advanced',
            pct: 80,
            desc: 'Прямой доступ к БД: Connection, PreparedStatement, транзакции.'
        },
        rest: {
            label: 'REST API',
            level: 'advanced',
            pct: 88,
            desc: 'Проектирование ресурсов, коды ответов, идемпотентность, версионирование.'
        },
        openapi: {
            label: 'OpenAPI',
            level: 'advanced',
            pct: 82,
            desc: 'Контракты API: спецификации, генерация клиентов и документации.'
        },
        postgres: {
            label: 'PostgreSQL',
            level: 'advanced',
            pct: 85,
            desc: 'Индексы, планы запросов, транзакции, оптимизация SQL.'
        },
        sql: {label: 'SQL', level: 'advanced', pct: 85, desc: 'Сложные выборки, join-ы, оконные функции, оптимизация.'},
        liquibase: {
            label: 'Liquibase',
            level: 'advanced',
            pct: 78,
            desc: 'Миграции схемы БД: changelog-и, откаты, версионирование.'
        },
        kafka: {
            label: 'Apache Kafka',
            level: 'advanced',
            pct: 78,
            desc: 'Топики, партиции, consumer-группы, доставка сообщений.'
        },
        docker: {label: 'Docker', level: 'advanced', pct: 82, desc: 'Образы, контейнеры, слои, оптимизация сборки.'},
        compose: {
            label: 'Docker-compose',
            level: 'advanced',
            pct: 80,
            desc: 'Локальные стенды: сервисы, сети, volume-ы, healthcheck-и.'
        },
        maven: {
            label: 'Apache Maven',
            level: 'advanced',
            pct: 82,
            desc: 'Сборка, зависимости, профили, плагины, multi-module.'
        },
        gitlabci: {
            label: 'GitLab CI',
            level: 'advanced',
            pct: 80,
            desc: 'Пайплайны: stages, jobs, артефакты, кэш, окружения.'
        },
        cicd: {label: 'CI/CD', level: 'advanced', pct: 80, desc: 'Автосборка, тесты и деплой на каждый коммит.'},
        json: {label: 'JSON', level: 'advanced', pct: 88, desc: 'Сериализация, схемы, Jackson, парсинг.'},
        xml: {label: 'XML', level: 'advanced', pct: 78, desc: 'Разметка, XSD, JAXB, парсинг.'},
        codereview: {
            label: 'Code Review',
            level: 'advanced',
            pct: 80,
            desc: 'Читаю diffs, аргументирую замечания, держу планку качества.'
        },
        techdoc: {
            label: 'Техническая документация',
            level: 'advanced',
            pct: 82,
            desc: 'Пишу так, чтобы было понятно без меня.'
        },
        confluence: {
            label: 'Confluence',
            level: 'advanced',
            pct: 80,
            desc: 'База знаний: страницы, шаблоны, структура.'
        },
        jira: {label: 'Jira', level: 'advanced', pct: 80, desc: 'Задачи, спринты, доски, отчётность.'},
        /* ── средний ── */
        hibernate: {label: 'Hibernate', level: 'mid', pct: 70, desc: 'ORM: маппинг, каскады, lazy/eager, кэш, N+1.'},
        k8s: {
            label: 'Kubernetes',
            level: 'mid',
            pct: 60,
            desc: 'Поды, деплойменты, сервисы, конфиги, базовый траблшутинг.'
        },
        jenkins: {label: 'Jenkins', level: 'mid', pct: 58, desc: 'Джобы, пайплайны, интеграция со сборкой.'},
        git: {label: 'Git', level: 'mid', pct: 72, desc: 'Ветки, rebase, merge, разрешение конфликтов.'},
        github: {label: 'GitHub', level: 'mid', pct: 70, desc: 'PR, issues, actions, code review.'},
        microservices: {
            label: 'Микросервисная архитектура',
            level: 'mid',
            pct: 65,
            desc: 'Границы сервисов, контракты, устойчивость, наблюдаемость.'
        },
        integration: {
            label: 'Системная интеграция',
            level: 'mid',
            pct: 62,
            desc: 'Стыковка систем: очереди, API, форматы, ретраи.'
        },
        swagger: {label: 'Swagger', level: 'mid', pct: 68, desc: 'Живая документация и песочница API.'},
        junit: {label: 'JUnit', level: 'mid', pct: 70, desc: 'Юнит-тесты: параметризация, ассерты, lifecycle.'},
        mockito: {label: 'Mockito', level: 'mid', pct: 62, desc: 'Моки, стабы, verify, изоляция зависимостей.'},
        tdd: {label: 'TDD', level: 'mid', pct: 58, desc: 'Красный → зелёный → рефакторинг.'},
        python: {label: 'Python', level: 'mid', pct: 55, desc: 'Скрипты, автоматизация, парсинг.'},
        gradle: {label: 'Gradle', level: 'mid', pct: 55, desc: 'Сборка, зависимости, таски.'},
        /* ── базовый ── */
        ai: {
            label: 'Основы работы с ИИ и LLM',
            level: 'basic',
            pct: 40,
            desc: 'Локальные LLM, Ollama, агенты, интеграция в Java.'
        },
        prompt: {
            label: 'Промт-инжиниринг',
            level: 'basic',
            pct: 42,
            desc: 'Проектирую промпты: роль, контекст, формат, итерации.'
        },
        english: {
            label: 'Английский язык',
            level: 'basic',
            pct: 35,
            desc: 'Читаю документацию и профессиональную литературу.'
        }
    },
    skillOrder: ['java', 'javase', 'streamapi', 'spring', 'jdbc', 'rest', 'openapi', 'postgres', 'sql', 'liquibase', 'kafka', 'docker', 'compose', 'maven', 'gitlabci', 'cicd', 'json', 'xml', 'codereview', 'techdoc', 'confluence', 'jira', 'hibernate', 'k8s', 'jenkins', 'git', 'github', 'microservices', 'integration', 'swagger', 'junit', 'mockito', 'tdd', 'python', 'gradle', 'ai', 'prompt', 'english'],
    projects: [
        {
            name: 'qwerty-service',
            status: 'production',
            desc: Q2,
            stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
            code: '#',
            demo: '#',
            repo: 'github.com/qwerty/qwerty-service'
        },
        {
            name: 'qwerty-bot',
            status: 'wip',
            desc: Q2,
            stack: ['Java', 'Kafka', 'Redis'],
            code: '#',
            demo: '#',
            repo: 'github.com/qwerty/qwerty-bot'
        },
        {
            name: 'qwerty-cli',
            status: 'pet',
            desc: Q2,
            stack: ['Java', 'Maven', 'JUnit 5'],
            code: '#',
            demo: '#',
            repo: 'github.com/qwerty/qwerty-cli'
        }
    ]
};
const PHRASES = [
    'The cake is a lie. But the coffee is real.',
    "There was a hole here. It's gone now.",
    '七転び八起き — семь раз упади, восемь раз поднимись.',
    '継続は力なり — постоянство есть сила.',
    "It's dangerous to go alone. Take this ☕",
    "418 — I'm a teapot.",
    '// TODO: sleep(8 * HOURS);'
];