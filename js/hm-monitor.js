/* ═══ sys.monitor для панели hacker_mode: LED, метры, tail -f, команды, квесты, цитаты ═══ */
(function () {
    const panel = document.getElementById('hmPanel');
    if (!panel) return;
    const feed = document.getElementById('hmFeed');
    const chips = panel.querySelector('.hm-chips');
    const leds = panel.querySelectorAll('.hm-led');
    const qList = document.getElementById('hmQuests');
    const qSum = document.getElementById('hmQuestSum');
    const qEl = document.getElementById('hmQuote');
    const M = {
        cpu: {bar: document.getElementById('hmCpu'), v: document.getElementById('hmCpuV'), x: 14},
        mem: {bar: document.getElementById('hmMem'), v: document.getElementById('hmMemV'), x: 36},
        net: {bar: document.getElementById('hmNet'), v: document.getElementById('hmNetV'), x: 6}
    };
    const RM = window.RM === true;
    const isOn = () => document.documentElement.classList.contains('hm-on');
    const isOver = () => document.documentElement.classList.contains('hm-over');
    const ts = () => new Date().toTimeString().slice(0, 8);

    const IDLE = [
        '[ok] cron: coffee --brew executed',
        '[..] gc: young gen 12ms',
        '[ok] kafka: consumer lag 0',
        '[..] ollama: model llama3.1 idle',
        '[ok] backup: portfolio.db → vault',
        '[..] cat: /dev/keyboard occupied',
        '[ok] ci: pipeline green · 4m 12s',
        '[..] pg: vacuum analyze done',
        '[ok] ssh: no new keys',
        '[..] docker: 3 containers healthy'
    ];
    const HOT = [
        '[!!] firewall: bypassed',
        '[ok] inject: payload neo.class loaded',
        '[!!] trace: route hidden via 6 proxies',
        '[ok] decrypt: portfolio.db → plain',
        '[!!] ids: signature spoofed',
        '[ok] shell: root@zyozi established',
        '[!!] cam: loop fed with static',
        '[ok] exfil: 0 bytes (мы честные)'
    ];
    const QUOTES = [
        '«Wake up, Neo…»',
        '«There is no spoon.»',
        '«Follow the white rabbit.»',
        '«The Matrix has you.»',
        '«I know kung fu.»',
        '«What is real? How do you define real?»',
        '«Коммит в пятницу — это тоже вера.»',
        '«Кофе — топливо матрицы.»'
    ];
    const RANKS = ['новичок в сети', 'скрипт-кидди', 'оператор сети', 'агент-стажёр', 'Neo approved'];

    function line(txt, cls) {
        const d = document.createElement('div');
        if (cls) d.className = cls;
        const s = document.createElement('span');
        s.className = 't';
        s.textContent = ts();
        d.appendChild(s);
        d.appendChild(document.createTextNode(txt));
        feed.appendChild(d);
        while (feed.children.length > 7) feed.removeChild(feed.firstChild);
    }

    function pushRandom() {
        const on = isOn();
        line((on ? HOT : IDLE)[Math.random() * (on ? HOT : IDLE).length | 0], on ? 'hot' : '');
    }

    function meter(el, target) {
        el.x += (target - el.x) * .35 + (Math.random() * 4 - 2);
        el.x = Math.max(1, Math.min(100, el.x));
        const n = Math.round(el.x / 5);
        el.bar.textContent = '█'.repeat(n) + '░'.repeat(20 - n);
        el.v.textContent = Math.round(el.x) + '%';
    }

    function tickMeters() {
        const on = isOn();
        meter(M.cpu, on ? 88 : 14);
        meter(M.mem, on ? 68 : 36);
        meter(M.net, on ? (isOver() ? 92 : 64) : 6);
        if (leds[2]) leds[2].classList.toggle('warn', on);
    }

    /* ── боевой журнал: галочки за реальные действия, хранятся между сессиями ── */
    let Q = {};
    try {
        Q = JSON.parse(localStorage.getItem('v_hm_quests') || '{}');
    } catch (e) {
    }

    function paintQuests() {
        [...qList.children].forEach(li => {
            const done = !!Q[li.dataset.q];
            li.classList.toggle('done', done);
            li.querySelector('.hm-q-box').textContent = done ? '[x]' : '[ ]';
        });
        const n = Object.keys(Q).filter(k => Q[k]).length;
        qSum.textContent = n + '/5 · ' + RANKS[n];
        qSum.classList.toggle('full', n === 5);
    }

    function done(q) {
        if (Q[q]) return;
        Q[q] = 1;
        try {
            localStorage.setItem('v_hm_quests', JSON.stringify(Q));
        } catch (e) {
        }
        paintQuests();
        line('quest complete: ' + q, 'hot');
    }

    let wasOn = false;
    document.addEventListener('v:hack', e => {
        if (e.detail.on) {
            wasOn = true;
            done('enter');
            if (e.detail.over) done('over');
        } else if (wasOn) {
            wasOn = false;
            done('exit');
        }
    });
    paintQuests();

    /* ── быстрые команды ── */
    const ACTS = {
        scan: () => {
            line('scan ports: 22/open 80/open 443/open 8080/filtered 31337/closed');
            line('scan done · 4 open · banner: portfolio-ssh 1.0');
        },
        trace: () => line('trace route: 6 hops → node7 → zyozi.github.io (12ms)'),
        dump: () => {
            if (isOn()) {
                line('dump secret.txt → telegram @ZY0ZIK · codeword «Matrix»', 'warn');
                done('dump');
            } else line('dump secrets: access denied — активируй hacker mode', 'warn');
        },
        ping: () => {
            line('ping neo: 42 ms · он уже здесь', 'hot');
            done('ping');
        }
    };
    chips.addEventListener('click', e => {
        const b = e.target.closest('.hm-chip');
        if (!b) return;
        (ACTS[b.dataset.act] || function () {
        })();
    });

    /* ── цитаты: печатаются и сменяются, прижаты к низу колонки ── */
    let qi = 0, qIv = 0;

    function typeQuote() {
        clearInterval(qIv);
        const t = QUOTES[qi % QUOTES.length];
        qi++;
        if (RM) {
            qEl.textContent = t;
            return;
        }
        qEl.textContent = '';
        let i = 0;
        qIv = setInterval(() => {
            i++;
            qEl.textContent = t.slice(0, i);
            if (i >= t.length) clearInterval(qIv);
        }, 28);
    }

    typeQuote();
    if (!RM) setInterval(typeQuote, 7000);

    function loopFeed() {
        setTimeout(() => {
            if (Math.random() < (isOn() ? .9 : .55)) pushRandom();
            loopFeed();
        }, isOver() ? 450 : isOn() ? 800 : 1500);
    }

    line('monitor online · tail -f /var/log/matrix');
    if (!RM) {
        loopFeed();
        setInterval(tickMeters, 700);
    } else tickMeters();
})();