/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ guestbook.log — ретро-гостевая: localStorage, 280 символов, 1 запись/час ═══ */
(function () {
    const root = document.querySelector('.guestbook-container');
    if (!root) return;
    const form = root.querySelector('#gbForm');
    const nameIn = root.querySelector('#gbName');
    const msgIn = root.querySelector('#gbMsg');
    const charsEl = root.querySelector('#gbChars');
    const btn = root.querySelector('#gbSubmit');
    const statusEl = root.querySelector('#gbStatus');
    const listEl = root.querySelector('#gbList');
    const totalEl = root.querySelector('#gbTotal');
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const KEY = 'v_guestbook';
    const LAST = 'v_gb_last';
    const HOUR = 3600000;
    const LIMIT = 280;

    /* сиды: старый форум уже жил до нас */
    const SEEDS = [
        {t: Date.parse('2026-12-18T14:32:00'), n: '@JavaFan', m: 'Крутой сайт! CRT-эффект — огонь 🔥'},
        {t: Date.parse('2026-12-18T12:15:00'), n: 'Anonymous_4821', m: 'Как ты сделал змейку?'},
        {t: Date.parse('2026-12-16T22:40:00'), n: '@night_owl', m: 'god mode нашёл с третьей попытки. Он прекрасен 🙏'},
        {t: Date.parse('2026-12-16T18:03:00'), n: 'Anonymous_0077', m: 'кот на клавиатуре — это про меня'},
        {
            t: Date.parse('2026-12-15T11:26:00'),
            n: '@qa_lead',
            m: 'Прошёл все пасхалки. Багов не нашёл, но я ещё вернусь 🐛'
        },
        {t: Date.parse('2026-12-14T08:57:00'), n: 'Anonymous_3133', m: 'coffee.count растёт быстрее, чем мой деплой'}
    ];

    function load() {
        try {
            const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
            return Array.isArray(raw)
                ? raw.filter(e => e && typeof e.m === 'string' && typeof e.n === 'string' && isFinite(e.t))
                : [];
        } catch (e) {
            return [];
        }
    }

    function fmt(ms) {
        const d = new Date(ms);
        const p = n => String(n).padStart(2, '0');
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
            ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    }

    function setStatus(text, kind) {
        statusEl.textContent = '// ' + text;
        statusEl.className = 'gb-status' + (kind ? ' ' + kind : '');
        statusEl.dataset.kind = kind || '';
    }

    function entryNode(e, isNew) {
        const row = document.createElement('div');
        row.className = 'gb-entry' + (isNew && !RM ? ' new' : '');
        const ts = document.createElement('span');
        ts.className = 'gb-ts';
        ts.textContent = '[' + fmt(e.t) + '] ';
        const nm = document.createElement('span');
        nm.className = 'gb-name ' + (e.n.indexOf('Anonymous') === 0 ? 'anon' : 'named');
        nm.textContent = e.n + ':';
        const tx = document.createElement('span');
        tx.className = 'gb-msg';
        tx.textContent = ' ' + e.m;
        row.append(ts, nm, tx);
        return row;
    }

    function render(newEntry) {
        const all = load().concat(SEEDS).sort((a, b) => b.t - a.t);
        listEl.innerHTML = '';
        all.forEach(e => listEl.appendChild(entryNode(e, e === newEntry)));
        totalEl.textContent = 'total_entries: ' + all.length;
    }

    function updateChars() {
        const n = msgIn.value.length;
        charsEl.textContent = 'chars: ' + n + '/' + LIMIT;
        charsEl.className = 'gb-chars' + (n >= LIMIT ? ' danger' : n > 240 ? ' warn' : '');
    }

    function cooldownLeft() {
        let last = 0;
        try {
            last = +localStorage.getItem(LAST) || 0;
        } catch (e) {
        }
        return Math.max(0, HOUR - (Date.now() - last));
    }

    function tickCooldown() {
        const ms = cooldownLeft();
        if (ms > 0) {
            const s = Math.ceil(ms / 1000);
            const mm = String(Math.floor(s / 60)).padStart(2, '0');
            const ss = String(s % 60).padStart(2, '0');
            btn.disabled = true;
            btn.textContent = '> cooldown ' + mm + ':' + ss;
            setStatus('rate limit: 1 entry / hour · next slot in ' + mm + ':' + ss, 'warn');
        } else {
            btn.disabled = false;
            btn.textContent = '> submit';
            if (statusEl.dataset.kind === 'warn') setStatus('rate limit: 1 entry / hour · slot free', '');
        }
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        const ms = cooldownLeft();
        if (ms > 0) {
            setStatus('ERROR 429: too many requests · retry in ' + Math.ceil(ms / 60000) + ' min', 'err');
            return;
        }
        const m = msgIn.value.trim();
        if (!m) {
            setStatus('ERROR 400: message is empty', 'err');
            msgIn.focus();
            return;
        }
        if (m.length > LIMIT) {
            setStatus('ERROR 413: message exceeds 280 chars', 'err');
            return;
        }
        let n = nameIn.value.trim().replace(/^@+/, '');
        n = n ? '@' + n.slice(0, 24) : 'Anonymous_' + Math.floor(1000 + Math.random() * 9000);
        const entry = {t: Date.now(), n: n, m: m.slice(0, LIMIT)};
        const mine = load();
        mine.push(entry);
        try {
            localStorage.setItem(KEY, JSON.stringify(mine));
            localStorage.setItem(LAST, String(entry.t));
        } catch (err) {
            setStatus('ERROR 507: localStorage full · entry not saved', 'err');
            return;
        }
        msgIn.value = '';
        updateChars();
        render(entry);
        listEl.scrollTop = 0;
        setStatus('entry appended · спасибо, что оставил след', 'ok');
        if (typeof toast === 'function') toast('[ok] guestbook: запись добавлена');
        tickCooldown();
    });

    msgIn.addEventListener('input', updateChars);
    msgIn.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (form.requestSubmit) form.requestSubmit();
            else form.dispatchEvent(new Event('submit', {cancelable: true}));
        }
    });

    updateChars();
    render();
    tickCooldown();
    setInterval(tickCooldown, 1000);
})();