/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═════════════════════════════════════════════════════════════
   ВЕСЬ ТЕКСТ САЙТА — ЗДЕСЬ.
   Навыки: pct — процент, level — 'advanced' | 'mid' | 'basic'.
   ═════════════════════════════════════════════════════════════ */
const LEVELS = {
    advanced: {ru: 'продвинутый', dir: 'advanced/', color: 'var(--ph)'},
    mid: {ru: 'средний', dir: 'mid/', color: 'var(--blue)'},
    basic: {ru: 'базовый', dir: 'basic/', color: 'var(--violet)'}
};

const CONTENT = {
    name: 'Vladimir Zolotov',
    short: 'Володя',
    role: 'Java Developer',
    resumeUrl: 'assets/vladimir-zolotov-resume.pdf',
    about: {
        t1: 'Привет! ',
        t2: 'Я Володя',
        experience: 'Ростелеком, май 2022 — июнь 2026 · 4 года 2 месяца',
        education: 'МФЮА, информатика и ВТ, 2025',
        text: '    Четыре года разбирал enterprise-бэкенд на части и собирал обратно — уже быстрее. ' +
            'Микросервисы в Ростелекоме, Java и Spring Boot 3, PostgreSQL, Kafka, Docker, Kubernetes.\n\n' +
            '    Два процесса ускорил на 80%, техдолг сократил на 20%. Сейчас строю мост в AI: RAG-бот, LLM API, ' +
            'эмбеддинги и pgvector.\n\n     Верю, что легаси — это не приговор, а список задач. Кофе на столе, ' +
            'кот на клавиатуре, спринт закрывается вовремя.',
        now: 'Создаю игру, бота, улучшаю сайт портфолио и пью кофе'
    },
    job: {
        open: true,
        location: 'Каменск-Уральский · удалённо',
        format: 'полная занятость · удалённый формат'
    },
    contacts: {
        telegram: '@ZY0ZIK',
        email: 'vovcan283@gmail.com',
        phone: '+7 (991) 661-14-38',
        github: 'github.com/ZYOZI',
        vk: 'vk.com/zyozi',
        discord: 'zyoz_02'
    },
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
            label: 'Spring Boot 3',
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
    skillOrder: ['java', 'javase', 'streamapi', 'spring', 'jdbc', 'rest', 'openapi', 'postgres', 'sql', 'liquibase',
        'kafka', 'docker', 'compose', 'maven', 'gitlabci', 'cicd', 'json', 'xml', 'codereview', 'techdoc',
        'confluence', 'jira', 'hibernate', 'k8s', 'jenkins', 'git', 'github', 'microservices', 'integration',
        'swagger', 'junit', 'mockito', 'tdd', 'python', 'gradle', 'ai', 'prompt', 'english'],
    projects: [
        {
            name: 'regeneration-game',
            status: 'wip',
            desc: '2D top-down RPG на Java и LibGDX. Прототип по мотивам визуальной новеллы «Перерождение»: герой Рэйзор попадает в иной мир и проходит путь от ученика Тени до воина.',
            stack: ['Java', 'Swing', 'JSON'],
            code: 'https://github.com/ZYOZI/regeneration-game',
            demo: '#',
            repo: 'github.com/ZYOZI/regeneration-game'
        },
        {
            name: 'portfolio-terminal',
            status: 'production',
            desc: 'Этот сайт: CRT-терминал на чистом HTML/CSS/JS без сборки. Шесть страниц, shell, кот и god mode.',
            stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
            code: 'https://github.com/ZYOZI/portfolio',
            demo: 'https://zyozi.github.io/portfolio/',
            repo: 'github.com/ZYOZI/portfolio'
        },
        {
            name: 'rag-bot',
            status: 'wip',
            desc: 'RAG-бот по своим документам: эмбеддинги, векторный поиск в pgvector, локальные модели через Ollama.',
            stack: ['Java', 'Spring AI', 'pgvector', 'Ollama'],
            code: '#',
            demo: '#',
            repo: 'github.com/ZYOZI/rag-bot'
        },
        {
            name: 'regeneration-game-site',
            status: 'wip',
            desc: 'Лендинг-спутник игры «Перерождение»: синопсис мира, галерея скриншотов и dev-лог команды. Чистый HTML/CSS/JS без сборки — в одном CRT-стиле с этим портфолио.',
            stack: ['HTML', 'CSS', 'JavaScript'],
            code: 'https://github.com/ZYOZI/RegenerationGameSite',
            demo: '#',
            repo: 'github.com/ZYOZI/RegenerationGameSite'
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