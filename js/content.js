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

/* ═══ треки noteblock.player: 9 пластинок, чиптюн-паттерны ═══
   lead/bass — ноты MIDI через запятую (0 = пауза), 32 шага;
   chords — 4 аккорда на такт; kick/snare/hat — позиции в 16-шаге. */
const P = s => s.split(',').map(Number);
const TRACKS = [
    {
        name: 'Zyozi.java',
        color: '#39d353',
        dark: '#1c7a30',
        dur: 222,
        bpm: 128,
        wave: 'square',
        cut: 2400,
        delay: 0,
        lead: P('69,0,72,0,76,0,72,0,69,0,72,0,76,0,79,0,77,0,76,0,72,0,76,0,74,0,72,0,69,0,0,0'),
        bass: P('45,0,0,0,45,0,0,0,41,0,0,0,41,0,0,0,48,0,0,0,48,0,0,0,43,0,0,0,43,0,0,0'),
        chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
        kick: [0, 8],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14]
    },
    {
        name: 'Regeneration',
        color: '#4aa3ff',
        dark: '#1d5c9e',
        dur: 178,
        bpm: 100,
        wave: 'sawtooth',
        cut: 1800,
        delay: .12,
        lead: P('62,0,65,0,69,0,65,0,62,0,65,0,70,0,69,0,67,0,65,0,62,0,65,0,60,0,62,0,0,0,0,0'),
        bass: P('38,0,0,0,38,0,0,0,34,0,0,0,34,0,0,0,41,0,0,0,41,0,0,0,36,0,0,0,36,0,0,0'),
        chords: [[50, 53, 57], [46, 50, 53], [41, 45, 48], [48, 52, 55]],
        kick: [0, 10],
        snare: [4, 12],
        hat: [2, 6, 10, 14]
    },
    {
        name: 'Coffee Break',
        color: '#a9713d',
        dark: '#5e3c1c',
        dur: 245,
        bpm: 76,
        wave: 'triangle',
        cut: 1200,
        delay: .18,
        lead: P('65,0,0,69,0,0,72,0,0,69,0,0,65,0,0,0,64,0,0,67,0,0,71,0,0,67,0,0,64,0,0,0'),
        bass: P('41,0,0,0,0,0,0,0,38,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0,36,0,0,0,0,0,0,0'),
        chords: [[53, 57, 60, 64], [50, 53, 57, 60], [43, 46, 50, 53], [48, 52, 55, 58]],
        kick: [0, 10],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14],
        soft: true
    },
    {
        name: 'Matrix Mode',
        color: '#111111',
        dark: '#000000',
        dur: 213,
        bpm: 60,
        wave: 'square',
        cut: 900,
        delay: .35,
        lead: P('0,0,64,0,0,0,0,0,0,0,67,0,0,0,0,0,0,0,63,0,0,0,0,0,0,0,60,0,0,0,0,0'),
        bass: P('33,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0,31,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0'),
        chords: [[45, 52, 57], [45, 52, 56], [43, 50, 55], [45, 52, 57]],
        kick: [0],
        snare: [],
        hat: [8],
        soft: true
    },
    {
        name: "Masachi's Theme",
        color: '#ffd83d',
        dark: '#9e8320',
        dur: 167,
        bpm: 88,
        wave: 'sine',
        cut: 3000,
        delay: .15,
        lead: P('67,0,71,0,74,0,71,0,69,0,67,0,64,0,0,0,62,0,64,0,67,0,64,0,62,0,60,0,0,0,0,0'),
        bass: P('43,0,0,0,43,0,0,0,40,0,0,0,40,0,0,0,36,0,0,0,36,0,0,0,38,0,0,0,38,0,0,0'),
        chords: [[55, 59, 62], [52, 55, 59], [48, 52, 55], [50, 54, 57]],
        kick: [0, 8],
        snare: [12],
        hat: [4, 12],
        soft: true
    },
    {
        name: 'Konami Code',
        color: '#ff6ac1',
        dark: '#9e2f74',
        dur: 72,
        bpm: 140,
        wave: 'square',
        cut: 3200,
        delay: 0,
        secret: true,
        lead: P('72,72,0,72,0,69,72,0,76,0,0,0,67,0,0,0,72,72,0,72,0,74,76,0,79,0,0,0,76,0,0,0'),
        bass: P('48,0,48,0,45,0,45,0,41,0,41,0,43,0,43,0,48,0,48,0,45,0,45,0,41,0,41,0,43,0,43,0'),
        chords: [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]],
        kick: [0, 4, 8, 12],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14]
    },
    {
        name: 'Sonechka.wav',
        color: '#c4a7e7',
        dark: '#6b4f8a',
        dur: 176,
        bpm: 102,
        wave: 'triangle',
        cut: 3200,
        delay: .25,
        lead: P('72,0,74,76,0,79,0,76,74,0,72,0,69,0,72,0,72,0,74,76,0,79,0,81,79,0,76,74,72,0,67,0'),
        bass: P('36,0,0,36,0,0,43,0,36,0,48,0,0,43,0,0,38,0,0,38,0,0,45,0,38,0,50,0,0,45,0,0'),
        chords: [[48, 52, 55, 59], [50, 54, 57, 60], [48, 52, 55, 62], [50, 54, 57, 64]],
        kick: [0, 7, 10],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14],
        soft: false
    },
    {
        name: 'Kafka Nights',
        color: '#ff9f43',
        dark: '#9e5a1c',
        dur: 189,
        bpm: 112,
        wave: 'sawtooth',
        cut: 1500,
        delay: .22,
        lead: P('69,0,0,69,0,72,0,71,0,0,69,0,67,0,0,0,69,0,0,69,0,74,0,72,0,0,71,0,67,0,0,0'),
        bass: P('45,45,0,45,45,0,45,0,41,41,0,41,41,0,41,0,43,43,0,43,43,0,43,0,40,40,0,40,40,0,40,0'),
        chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]],
        kick: [0, 4, 8, 12],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14]
    },
    {
        name: 'Deploy Friday',
        color: '#ff5470',
        dark: '#9e2438',
        dur: 141,
        bpm: 132,
        wave: 'square',
        cut: 2800,
        delay: .08,
        lead: P('64,64,0,67,0,64,0,62,64,0,67,0,71,0,69,0,64,64,0,67,0,64,0,62,60,0,62,0,64,0,0,0'),
        bass: P('40,0,40,0,40,0,40,0,36,0,36,0,36,0,36,0,43,0,43,0,43,0,43,0,38,0,38,0,38,0,38,0'),
        chords: [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],
        kick: [0, 4, 8, 12],
        snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14]
    }
];
CONTENT.tracks = TRACKS;