/* ═══ random_fact.sh — генератор фактов о Володе: категории, редкие 5%, коллекция 30 ═══ */
(function () {
    const panel = document.getElementById('rfPanel');
    if (!panel) return;
    const $id = id => document.getElementById(id);
    const cmd = $id('rfCmd'), card = $id('rfCard'), numEl = $id('rfNum'), catEl = $id('rfCat');
    const textEl = $id('rfText'), credBox = $id('rfCred'), meter = $id('rfMeter'), credVal = $id('rfCredVal');
    const genBtn = $id('rfGen'), shareBtn = $id('rfShare'), filters = $id('rfFilters');
    const countEl = $id('rfCount'), rareCountEl = $id('rfRareCount'), bar = $id('rfBar'), log = $id('rfLog');
    const RM = window.RM === true;

    const CATS = {
        personal: {g: '♥', label: 'личный'},
        tech: {g: '⚙', label: 'технический'},
        absurd: {g: '✦', label: 'абсурдный'},
        rare: {g: '★', label: 'редкий'}
    };
    const F = (n, c, v, t) => ({n, c, v, t});
    const FACTS = [
        F(1, 'personal', 99.9, 'Володя выпил 147 чашек кофе, пока делал этот сайт.'),
        F(2, 'personal', 97.4, 'Любимая фраза Володи: «Я подумаю над вашим предложением».'),
        F(3, 'personal', 91.2, 'Кот Володи спит на клавиатуре ровно во время дейли.'),
        F(4, 'personal', 100, 'Володя гладил кота 300 раз за одну сессию этого сайта. Счётчик не врёт.'),
        F(5, 'personal', 99.9, 'Сонечка одобрила палитру этого сайта с первого раза. Это ли не достижение?'),
        F(6, 'personal', 86.3, 'Володя пишет резюме в инфостиле, а отклики — с душой.'),
        F(7, 'personal', 94.7, 'Первый коммерческий коммит Володи случился в 2022. С тех пор он не спит спокойно.'),
        F(8, 'personal', 98.2, 'Володя держит GTX 1080 Ti как боевого коня: локальные LLM крутятся на ней без облаков.'),
        F(9, 'personal', 95.5, 'Володя однажды объяснял любимой HTML/CSS через презентацию. Она поняла. Он гордился.'),
        F(10, 'personal', 92.8, 'Кофе на столе, кот на клавиатуре, спринт закрывается вовремя — это не био, это распорядок.'),
        F(11, 'tech', 99.9, 'Володя однажды задеплоил прод в пятницу. Выжил.'),
        F(12, 'tech', 99.1, 'Володя потратил 1 час на баг, который оказался опечаткой в конфиге.'),
        F(13, 'tech', 74.6, 'Володя может написать Spring Boot приложение с закрытыми глазами (но не будет: код не скомпилируется).'),
        F(14, 'tech', 96.4, 'Два процесса ускорены на 80%. Володя до сих пор пересматривает тот EXPLAIN ANALYZE как финал чемпионата.'),
        F(15, 'tech', 93.0, 'Володя считает документацию частью работы, а не наказанием.'),
        F(16, 'tech', 91.8, 'Володя однажды прочитал топик с начала. Просто чтобы убедиться, что ничего не потерялось. Не потерялось.'),
        F(17, 'tech', 97.7, 'Володя переводил legacy-модули на Spring Boot и выжил в merge-конфликтах.'),
        F(18, 'tech', 93.4, 'Володя скормил RAG-боту свои конспекты. Теперь бот цитирует его аккуратнее, чем он сам на собеседовании.'),
        F(19, 'tech', 95.2, 'Володя пишет тесты по TDD: красный, зелёный, рефакторинг, кофе.'),
        F(20, 'tech', 88.8, 'Code Review Володи начинается с «смотри, тут интересно» и заканчивается тремя правками.'),
        F(21, 'absurd', 88.1, 'Володя создал 8 AI-персонажей, чтобы не общаться с реальными людьми.'),
        F(22, 'absurd', 61.3, 'Рэйзор, герой игры Володи, однажды отказался идти по сюжету и ушёл пить кофе.'),
        F(23, 'absurd', 77.7, 'Володя утверждает, что его кот делает code review лучше половины коллег. Кот подтверждает мяу.'),
        F(24, 'absurd', 82.4, 'Володя однажды закоммитил «fix». Внутри было 47 файлов. Никто не спросил.'),
        F(25, 'absurd', 55.5, 'Матрица на этом сайте включается не кодом Конами, а силой мысли Володи. (Шутка. Кодом.)'),
        F(26, 'absurd', 91.9, 'Володя разговаривает с Ollama как с коллегой. Ollama отвечает токенами и не жалуется.'),
        F(27, 'absurd', 99.0, 'Володя верит, что legacy — это не приговор, а список задач. Список бесконечен.'),
        F(28, 'absurd', 84.2, 'Однажды Володя написал цикл, который печатал «hello» 10 000 раз. Просто чтобы посмотреть.'),
        F(29, 'absurd', 96.6, 'Володя хранит секретный арт про себя в галерее. Он ждёт того, кто долистает.'),
        F(30, 'absurd', 100, 'Володя сделал кнопку «не нажимать». Её нажали 7 раз. Он всё записал.'),
        F(91, 'rare', 100, 'ТЫ НАШЁЛ РЕДКИЙ ФАКТ! Володя передаёт привет и угощает кофе.'),
        F(92, 'rare', 98.7, 'Редкий факт: этот сайт собирался ночами под майнкрафт лоу-фай. Соседи не в курсе.'),
        F(93, 'rare', 92.2, 'Редкий факт: у Володи есть ветка, которую он не мержит из принципа. Она красивая.'),
        F(94, 'rare', 100, 'СЕКРЕТ: Сонечка — соавтор палитры и главный QA этого сайта.')
    ];
    const BASE = FACTS.filter(f => f.c !== 'rare');
    const RARE = FACTS.filter(f => f.c === 'rare');

    let seen = [], seenRare = [], filter = 'all', bag = [], current = null, typeRaf = 0, history = [];
    try {
        seen = JSON.parse(localStorage.getItem('v_rf_seen') || '[]');
    } catch (e) {
    }
    try {
        seenRare = JSON.parse(localStorage.getItem('v_rf_rare') || '[]');
    } catch (e) {
    }
    try {
        filter = localStorage.getItem('v_rf_filter') || 'all';
    } catch (e) {
    }
    const save = (k, v) => {
        try {
            localStorage.setItem(k, JSON.stringify(v));
        } catch (e) {
        }
    };
    const shuffle = a => {
        a = a.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.random() * (i + 1) | 0;
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };
    const pool = () => filter === 'all' ? BASE : BASE.filter(f => f.c === filter);

    function refill() {
        bag = shuffle(pool().map(f => f.n));
    }

    (function buildBar() {
        for (let i = 0; i < 30; i++) bar.appendChild(document.createElement('i'));
    })();
    (function buildMeter() {
        for (let i = 0; i < 10; i++) meter.appendChild(document.createElement('i'));
    })();

    function paintCount() {
        const n = seen.length;
        countEl.innerHTML = 'Вы узнали ' + n + ' из 30 фактов' + (n >= 30 ? ' <span class="rf-collector">★ COLLECTOR</span>' : '');
        rareCountEl.textContent = 'редких: ' + seenRare.length + '/' + RARE.length;
        [...bar.children].forEach((el, i) => el.classList.toggle('on', i < n));
    }

    function typeText(t) {
        cancelAnimationFrame(typeRaf);
        if (RM) {
            textEl.textContent = t;
            return;
        }
        let i = 0;
        const per = Math.max(2, Math.round(t.length / 60));
        textEl.textContent = '';
        const step = () => {
            i = Math.min(t.length, i + per);
            textEl.textContent = t.slice(0, i);
            if (i < t.length) typeRaf = requestAnimationFrame(step);
        };
        typeRaf = requestAnimationFrame(step);
    }

    function show(f, echo) {
        current = f;
        cmd.textContent = echo || ('$ generate --fact  →  #' + f.n);
        card.dataset.cat = f.c;
        numEl.textContent = 'FACT #' + String(f.n).padStart(2, '0');
        catEl.textContent = CATS[f.c].g + ' ' + CATS[f.c].label;
        credBox.hidden = false;
        const fill = Math.round(f.v / 10);
        [...meter.children].forEach((el, i) => el.classList.toggle('on', i < fill));
        credVal.textContent = f.v.toFixed(1) + '%';
        credVal.className = 'rf-cred-val ' + (f.v >= 95 ? 'hi' : f.v >= 80 ? 'mid' : 'lo');
        typeText(f.t);
        shareBtn.disabled = false;
        genBtn.textContent = '[ СЛЕДУЮЩИЙ ФАКТ ]';
        if (f.c === 'rare') {
            card.classList.remove('rf-rare');
            void card.offsetWidth;
            card.classList.add('rf-rare');
            if (!seenRare.includes(f.n)) {
                seenRare.push(f.n);
                save('v_rf_rare', seenRare);
                if (window.toast) toast('[★] Редкий факт найден! ' + seenRare.length + '/' + RARE.length);
            }
        } else if (!seen.includes(f.n)) {
            seen.push(f.n);
            save('v_rf_seen', seen);
            if (seen.length === 30 && window.toast) toast('[★] Коллекция фактов собрана: 30/30!');
        }
        paintCount();
        history.unshift(f.n);
        history = history.slice(0, 8);
        renderLog();
        try {
            localStorage.setItem('v_rf_last', String(f.n));
        } catch (e) {
        }
    }

    function renderLog() {
        log.innerHTML = '';
        if (!history.length) {
            const d = document.createElement('div');
            d.className = 'rf-log-empty';
            d.textContent = 'log: пусто — сгенерируй первый факт';
            log.appendChild(d);
            return;
        }
        history.forEach(n => {
            const f = FACTS.find(x => x.n === n);
            const b = document.createElement('button');
            b.type = 'button';
            b.innerHTML = '<span class="n">#' + String(f.n).padStart(2, '0') + '</span><span class="g">' + CATS[f.c].g + '</span><span class="t"></span>';
            b.querySelector('.t').textContent = f.t;
            b.title = 'Показать факт #' + f.n;
            b.addEventListener('click', () => show(f, '$ recall --fact ' + f.n));
            log.appendChild(b);
        });
    }

    function generate() {
        if (Math.random() < .05) {
            const unseen = RARE.filter(f => !seenRare.includes(f.n));
            const pick = (unseen.length ? unseen : RARE)[Math.random() * (unseen.length ? unseen.length : RARE.length) | 0];
            show(pick, '$ generate --fact --rare  →  #' + pick.n);
            return;
        }
        if (!bag.length) refill();
        const n = bag.pop();
        show(FACTS.find(f => f.n === n));
    }

    genBtn.addEventListener('click', generate);
    card.addEventListener('click', () => {
        if (current) {
            cancelAnimationFrame(typeRaf);
            textEl.textContent = current.t;
        }
    });
    shareBtn.addEventListener('click', async () => {
        if (!current) return;
        const f = current;
        const payload = 'FACT #' + String(f.n).padStart(2, '0') + ' · ' + CATS[f.c].label + '\n' + f.t +
            '\n[достоверность: ' + f.v.toFixed(1) + '%]\n— random_fact.sh · zyozi.github.io/portfolio';
        try {
            await navigator.clipboard.writeText(payload);
        } catch (e) {
            const ta = document.createElement('textarea');
            ta.value = payload;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        if (window.toast) toast('[ok] Факт #' + f.n + ' скопирован в буфер');
    });
    filters.addEventListener('click', e => {
        const b = e.target.closest('.rf-chip');
        if (!b) return;
        filter = b.dataset.f;
        try {
            localStorage.setItem('v_rf_filter', filter);
        } catch (err) {
        }
        [...filters.children].forEach(c => c.classList.toggle('on', c === b));
        refill();
        cmd.textContent = '$ filter --cat ' + filter + '  ·  pool: ' + pool().length;
    });

    /* хоткеи только над панелью — не конфликтуют со змейкой, плеером и навигацией */
    document.addEventListener('keydown', e => {
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (!(panel.matches(':hover') || panel.contains(document.activeElement))) return;
        if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
            e.preventDefault();
            e.stopPropagation();
            generate();
        } else if ((e.key === 'c' || e.key === 'C' || e.key === 'с' || e.key === 'С') && current) {
            e.preventDefault();
            e.stopPropagation();
            shareBtn.click();
        }
    }, true);

    /* старт: восстанавливаем фильтр и последний факт */
    [...filters.children].forEach(c => c.classList.toggle('on', c.dataset.f === filter));
    refill();
    paintCount();
    renderLog();
    let last = 0;
    try {
        last = +localStorage.getItem('v_rf_last') || 0;
    } catch (e) {
    }
    const lf = FACTS.find(f => f.n === last);
    if (lf) show(lf, '$ restore --last  →  #' + lf.n);
})();