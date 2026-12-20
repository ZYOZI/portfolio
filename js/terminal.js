/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ терминал: PowerShell-прогресс, длинная загрузка, цвета, кнопки, команды ═══ */
(function () {
    const FILES = {
        main: 'index.html',
        about: 'about.html',
        skills: 'skills.html',
        projects: 'projects.html',
        contacts: 'contacts.html',
        konami: 'konami.html'
    };
    const SPIN = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    const CAT_ART = ' /\\_/\\\n( o.o )\n /| |\\';
    const CANCEL = {cancelled: true};
    const VERBOSE = [
        'VERBOSE: Loading module "Portfolio.Core"…',
        'VERBOSE: Resolving dependency graph…',
        'VERBOSE: Reading cached profile (UTF-8)…',
        'VERBOSE: Pipeline: CRT / phosphor / scanlines',
        'VERBOSE: Objects returned: 38',
        'VERBOSE: Culture ru-RU applied.'
    ];
    const hist = [];
    let hIdx = 0, open = false, busy = false, greeted = false, tabIdx = 0, tabBase = '';
    let maxed = false, cancelFlag = false, activePsp = null;
    try {
        maxed = localStorage.getItem('v_termmax') === '1';
    } catch (e) {
    }

    const win = document.createElement('div');
    win.className = 'term';
    win.hidden = true;
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'Терминал портфолио');
    win.innerHTML =
        '<div class="term-head"><span class="term-title">PS portfolio&gt;</span>' +
        '<span class="term-hint">нажми команду ниже · Tab — дополнить · ↑↓ — история · Ctrl+C — прервать · Esc — закрыть</span>' +
        '<button class="term-hbtn term-max" aria-label="Развернуть терминал">[⤢]</button>' +
        '<button class="term-hbtn term-x" aria-label="Закрыть терминал">[x]</button></div>' +
        '<div class="term-log"></div>' +
        '<div class="term-chips"></div>' +
        '<div class="term-line"><span class="term-ps">PS portfolio&gt;</span>' +
        '<input type="text" autocomplete="off" spellcheck="false" placeholder="нажми кнопку выше или введи команду" aria-label="Команда терминала"></div>';
    document.body.appendChild(win);
    const log = win.querySelector('.term-log');
    const chips = win.querySelector('.term-chips');
    const input = win.querySelector('.term-line input');
    const maxBtn = win.querySelector('.term-max');

    const btn = document.createElement('button');
    btn.className = 'term-btn';
    btn.textContent = '>_ терм';
    btn.title = 'Терминал (клавиша ~)';
    const clock = $('clock');
    clock.parentNode.insertBefore(btn, clock);

    /* подсказка внизу: один раз за сессию */
    const hint = document.createElement('div');
    hint.className = 'hint-banner';
    hint.hidden = true;
    hint.innerHTML = 'терминал: клавиша <b>~</b> или кнопка <b>&gt;_</b> внизу справа';
    hint.title = 'Открыть терминал';
    document.body.appendChild(hint);
    let hintT;

    function showHint() {
        let shown = false;
        try {
            shown = sessionStorage.getItem('v_hint') === '1';
        } catch (e) {
        }
        if (shown || open) return;
        try {
            sessionStorage.setItem('v_hint', '1');
        } catch (e) {
        }
        hint.hidden = false;
        requestAnimationFrame(() => hint.classList.add('on'));
        document.dispatchEvent(new CustomEvent('v:hint', {detail: {visible: true}}));
        clearTimeout(hintT);
        hintT = setTimeout(hideHint, 9000);
    }

    function hideHint() {
        clearTimeout(hintT);
        if (hint.hidden) return;
        hint.classList.remove('on');
        document.dispatchEvent(new CustomEvent('v:hint', {detail: {visible: false}}));
        setTimeout(() => {
            hint.hidden = true;
        }, 380);
    }

    hint.addEventListener('click', () => {
        hideHint();
        setOpen(true);
    });
    if (window.V_BOOT_DONE) setTimeout(showHint, 1500);
    else document.addEventListener('v:boot', () => setTimeout(showHint, 1500), {once: true});

    /* ── вывод ── */
    function scroll() {
        log.scrollTop = log.scrollHeight;
    }

    function print(txt, cls) {
        const d = document.createElement('div');
        d.className = 't-out' + (cls ? ' ' + cls : '');
        d.textContent = txt;
        log.appendChild(d);
        scroll();
        return d;
    }

    function echo(cmd) {
        const d = document.createElement('div');
        d.className = 't-echo';
        d.textContent = 'PS portfolio> ' + cmd;
        log.appendChild(d);
        scroll();
    }

    function kv(k, v, cls) {
        const d = document.createElement('div');
        d.className = 't-kv';
        const a = document.createElement('span');
        a.className = 'k';
        a.textContent = k;
        const s = document.createElement('span');
        s.className = 'sep';
        s.textContent = ':';
        const b = document.createElement('span');
        b.className = 'v' + (cls ? ' ' + cls : '');
        b.textContent = v;
        d.append(a, s, b);
        log.appendChild(d);
        scroll();
    }

    function actions(list) {
        const row = document.createElement('div');
        row.className = 't-acts';
        list.forEach(item => {
            const b = document.createElement('button');
            b.className = 't-act' + (item[2] ? ' ' + item[2] : '');
            b.textContent = '[ ' + item[0] + ' ]';
            b.addEventListener('click', item[1]);
            row.appendChild(b);
        });
        log.appendChild(row);
        scroll();
    }

    function checkCancel() {
        if (cancelFlag) throw CANCEL;
    }

    async function beat(ms) {
        checkCancel();
        await sleep(RM ? 0 : ms);
        checkCancel();
    }

    /* ── PowerShell Write-Progress ── */
    function barCols() {
        const fs = parseFloat(getComputedStyle(log).fontSize) || 13.5;
        return Math.max(18, Math.min(72, Math.floor((log.clientWidth - 34) / (fs * 0.6))));
    }

    function eta(ms) {
        const s = Math.max(0, Math.ceil(ms / 1000));
        const p = n => String(n).padStart(2, '0');
        return 'Remaining: ' + p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60);
    }

    function easeProgress(p) {
        let v;
        if (p < .2) v = p * 1.6;
        else if (p < .5) v = .32 + (p - .2) * .9;
        else if (p < .72) v = .59 + (p - .5) * .35;
        else v = .667 + (p - .72) * 1.19;
        return Math.max(0, Math.min(1, v));
    }

    function makePsp(activity, status) {
        const el = document.createElement('div');
        el.className = 't-psp';
        el.innerHTML =
            '<div class="psp-act"></div>' +
            '<div class="psp-status"><span class="psp-spin"></span><span class="psp-txt"></span></div>' +
            '<div class="psp-bar">[<span class="psp-fill"></span><span class="psp-rest"></span>]</div>' +
            '<div class="psp-meta"><span class="psp-pct">0%</span><span class="psp-eta"></span></div>';
        log.appendChild(el);
        scroll();
        const act = el.querySelector('.psp-act');
        const spin = el.querySelector('.psp-spin');
        const txt = el.querySelector('.psp-txt');
        const fill = el.querySelector('.psp-fill');
        const rest = el.querySelector('.psp-rest');
        const pct = el.querySelector('.psp-pct');
        const etaEl = el.querySelector('.psp-eta');
        act.textContent = activity;
        txt.textContent = status;
        let cols = barCols(), lastFrac = 0, lastRemain = 0, si = 0;

        function paint() {
            const n = Math.round(lastFrac * cols);
            fill.textContent = 'o'.repeat(n);
            rest.textContent = '░'.repeat(Math.max(0, cols - n));
            pct.textContent = Math.round(lastFrac * 100) + '%';
            etaEl.textContent = eta(lastRemain);
            spin.textContent = SPIN[si++ % SPIN.length];
        }

        paint();
        return {
            el,
            set(frac, remain) {
                lastFrac = frac;
                lastRemain = remain;
                paint();
            },
            status(t) {
                txt.textContent = t;
            },
            resize() {
                cols = barCols();
                paint();
            },
            remove() {
                el.remove();
            }
        };
    }

    addEventListener('resize', () => {
        if (activePsp) activePsp.resize();
    });

    function verboseBefore(el, text) {
        const d = document.createElement('div');
        d.className = 't-out t-verbose';
        d.textContent = text;
        log.insertBefore(d, el);
        scroll();
    }

    async function task(label, ms, activity, stages) {
        checkCancel();
        if (RM) {
            print('✓ ' + label + ' — готово за 0.0 с', 't-ok');
            return;
        }
        const psp = makePsp(activity, stages[0]);
        activePsp = psp;
        const pool = VERBOSE.slice().sort(() => Math.random() - .5);
        const marks = [.16, .48, .78];
        let vi = 0;
        const t0 = performance.now();
        try {
            await new Promise((resolve, reject) => {
                const iv = setInterval(() => {
                    if (cancelFlag) {
                        clearInterval(iv);
                        reject(CANCEL);
                        return;
                    }
                    const el = performance.now() - t0;
                    const p = Math.min(1, el / ms);
                    psp.set(easeProgress(p), ms - el);
                    psp.status(stages[Math.min(stages.length - 1, Math.floor(p * stages.length))]);
                    if (vi < marks.length && p >= marks[vi]) {
                        verboseBefore(psp.el, pool[vi % pool.length]);
                        vi++;
                    }
                    if (p >= 1) {
                        clearInterval(iv);
                        resolve();
                    }
                }, 90);
            });
        } finally {
            psp.remove();
            activePsp = null;
        }
        print('✓ ' + label + ' — готово за ' + (ms / 1000).toFixed(1) + ' с', 't-ok');
        await beat(180);
    }

    async function typePrint(txt, cls, speed) {
        checkCancel();
        const d = print('', cls);
        const cur = document.createElement('span');
        cur.className = 't-cursor';
        cur.textContent = '_';
        d.appendChild(cur);
        for (const ch of txt) {
            checkCancel();
            cur.insertAdjacentText('beforebegin', ch);
            scroll();
            await sleep(RM ? 0 : (speed || 14));
        }
        cur.remove();
    }

    function go(file) {
        if (typeof navTo === 'function') navTo(file); else location.href = file;
    }

    function mailto() {
        location.href = 'mailto:' + CONTENT.contacts.email +
            '?subject=' + encodeURIComponent('Предложение для ' + CONTENT.name) +
            '&body=' + encodeURIComponent('Привет, ' + CONTENT.short + '!\n\n');
    }

    function bar(pct) {
        const n = Math.round(pct / 100 * BAR_LEN);
        return '█'.repeat(n) + '░'.repeat(BAR_LEN - n);
    }

    /* ── команды ── */
    const CMD = {
        about: {
            desc: 'обо мне', run: async () => {
                await task('обо мне', 2200, 'Get-Content .\\about.java', ['Подключение к профилю', 'Чтение about.java', 'Форматирование вывода']);
                kv('имя', CONTENT.name);
                await beat(120);
                kv('роль', CONTENT.role, 'teal');
                await beat(120);
                kv('опыт', CONTENT.about.experience);
                await beat(120);
                kv('вуз', CONTENT.about.education);
                await beat(220);
                await typePrint(CONTENT.about.text, '', 5);
                await beat(200);
                kv('сейчас', CONTENT.about.now, 'gold');
                actions([
                    ['открыть страницу About', () => go('about.html')],
                    ['скачать резюме', () => downloadResume(), 'gold']
                ]);
            }
        },
        skills: {
            desc: 'навыки', run: async () => {
                await task('навыки', 2600, 'Get-Skill -GroupBy Level', ['Загрузка дерева навыков', 'Сортировка по уровням', 'Отрисовка шкал']);
                for (const lv of ['advanced', 'mid', 'basic']) {
                    const ids = CONTENT.skillOrder.filter(id => CONTENT.skills[id].level === lv);
                    print('');
                    print(LEVELS[lv].dir + '  // ' + LEVELS[lv].ru + ' · ' + ids.length, 't-head');
                    for (const id of ids.slice(0, 8)) {
                        checkCancel();
                        const s = CONTENT.skills[id];
                        const d = document.createElement('div');
                        d.className = 't-kv';
                        const a = document.createElement('span');
                        a.className = 'k';
                        a.style.minWidth = '26ch';
                        a.textContent = s.label;
                        const b = document.createElement('span');
                        b.className = 't-bar' + (lv === 'mid' ? ' mid' : lv === 'basic' ? ' basic' : '');
                        b.textContent = bar(s.pct);
                        const c = document.createElement('span');
                        c.className = 'v';
                        c.style.color = 'var(--muted)';
                        c.textContent = ' ' + s.pct + '%';
                        d.append(a, b, c);
                        log.appendChild(d);
                        scroll();
                        await sleep(RM ? 0 : 55);
                    }
                    if (ids.length > 8) print('  …ещё ' + (ids.length - 8) + ' на странице Skills', 't-dim');
                    await beat(200);
                }
                actions([['открыть страницу Skills', () => go('skills.html')]]);
            }
        },
        projects: {
            desc: 'проекты', run: async () => {
                await task('проекты', 2400, 'Get-ChildItem ~\\projects', ['Сканирование каталога', 'Чтение манифестов', 'Сборка карточек']);
                for (const p of CONTENT.projects) {
                    print('');
                    print('~/projects/' + p.name + '  [' + p.status + ']', 't-head');
                    await beat(140);
                    await typePrint(p.desc, '', 4);
                    kv('стек', p.stack.join(', '), 'teal');
                    kv('repo', p.repo);
                    await beat(220);
                }
                actions([
                    ['открыть страницу Projects', () => go('projects.html')],
                    ['открыть GitHub', () => window.open('https://' + CONTENT.contacts.github, '_blank', 'noopener')]
                ]);
            }
        },
        contacts: {
            desc: 'контакты', run: async () => {
                await task('контакты', 2000, 'Get-ContactCard', ['Проверка каналов', 'Загрузка условий', 'Форматирование']);
                kv('email', CONTENT.contacts.email, 'teal');
                await beat(140);
                if (CONTENT.contacts.telegram) kv('telegram', CONTENT.contacts.telegram, 'teal');
                kv('github', CONTENT.contacts.github, 'teal');
                await beat(140);
                if (CONTENT.contacts.vk) kv('vk', CONTENT.contacts.vk, 'teal');
                if (CONTENT.contacts.discord) kv('discord', CONTENT.contacts.discord, 'teal');
                await beat(160);
                kv('локация', CONTENT.job.location);
                await beat(140);
                kv('формат', CONTENT.job.format);
                actions([
                    ['написать письмо', mailto],
                    ['скопировать email', () => copyText(CONTENT.contacts.email)],
                    ['открыть страницу Contacts', () => go('contacts.html')]
                ]);
            }
        },
        resume: {
            desc: 'скачать резюме', run: async () => {
                await task('резюме', 1900, 'Export-Resume -Format txt', ['Сбор данных', 'Сборка документа', 'Запись файла']);
                downloadResume();
                print(resumeFileName() + ' — сохранён в загрузки', 't-ok');
                actions([['скачать ещё раз', () => downloadResume(), 'gold']]);
            }
        },
        coffee: {
            desc: 'сварить кофе', run: async () => {
                await task('кофе', 2800, 'Start-Brew -Strength strong', ['Нагрев воды', 'Помол зерна', 'Экстракция']);
                brew();
                print('☕ кофе готов. продуктивность +10%', 't-ok');
                kv('brew.count', String(+localStorage.getItem('v_coffee') || 0), 'gold');
                actions([['сварить ещё', () => run('coffee')]]);
            }
        },
        cat: {
            desc: 'позвать кота', run: async () => {
                await task('кот', 1700, 'Invoke-Cat -Pet', ['Поиск кота', 'Кот сопротивляется', 'Кот сдался']);
                const el = $('acat') || $('cat');
                if (el) el.click();
                print(CAT_ART, 't-ok');
                await beat(160);
                print('mrrp. кот пришёл и требует внимания');
                kv('pet.count', String(+localStorage.getItem('v_pet') || 0), 'gold');
                actions([['позвать ещё', () => run('cat')]]);
            }
        },
        hire: {
            desc: 'предложить работу', run: async () => {
                await task('проверка прав', 2400, 'Test-Permission -Role recruiter', ['Проверка прав', 'Валидация оффера', 'Выдача доступа']);
                print('ACCESS GRANTED', 't-huge');
                await beat(260);
                await typePrint(CONTENT.short + ' открыт к предложениям tg ' + CONTENT.contacts.telegram, '', 10);
                await beat(160);
                kv('формат', CONTENT.job.format);
                kv('локация', CONTENT.job.location);
                actions([
                    ['написать письмо', mailto],
                    ['открыть контакты', () => run('contacts')]
                ]);
            }
        },
        help: {
            desc: 'помощь', run: async () => {
                await task('справка', 900, 'Get-Help portfolio', ['Загрузка справки']);
                print('команды (можно нажимать кнопки внизу):');
                for (const k of Object.keys(CMD)) {
                    checkCancel();
                    print('  ' + k.padEnd(10, ' ') + ' — ' + CMD[k].desc, 't-dim');
                    await sleep(RM ? 0 : 40);
                }
                print('Tab — дополнить · ↑↓ — история · Ctrl+C — прервать · ~ или Esc — закрыть · [⤢] — на весь экран', 't-dim');
            }
        },
        clear: {
            desc: 'очистить экран', run: async () => {
                log.innerHTML = '';
            }
        },
        whoami: {
            desc: 'кто я', hidden: true, run: async () => {
                await task('профиль', 1200, 'Get-Identity', ['Чтение профиля']);
                print(CONTENT.name + ' — ' + CONTENT.role);
                print(CONTENT.about.experience);
                kv('сейчас', CONTENT.about.now, 'gold');
            }
        },
        ls: {
            desc: 'список страниц', hidden: true, run: async () => {
                await task('каталог', 1000, 'Get-ChildItem .\\', ['Чтение каталога']);
                print(Object.values(FILES).join('  '));
            }
        },
        open: {
            desc: 'открыть страницу: open skills', hidden: true, run: async (arg) => {
                const f = FILES[arg];
                if (!f) {
                    print('usage: open main|about|skills|projects|contacts|konami', 't-err');
                    return;
                }
                await task('канал ' + arg, 1200, 'Switch-Channel -Name ' + arg, ['Подготовка канала', 'Синхронизация']);
                print('открываю ' + arg + '…', 't-ok');
                setTimeout(() => go(f), 320);
            }
        },
        god: {
            desc: 'god mode', hidden: true, run: async () => {
                await task('проверка ключа', 1500, 'Test-GodMode', ['Проверка ключа']);
                if (localStorage.getItem('v_god') === '1') {
                    print('god mode: ON', 't-ok');
                    if (typeof runMatrix === 'function' && !RM) runMatrix();
                } else print('access denied. попробуй ↑ ↑ ↓ ↓ ← → ← → B A', 't-err');
            }
        },
        exit: {
            desc: 'закрыть терминал', hidden: true, run: async () => {
                setOpen(false);
            }
        }
    };
    const ALIAS = {pet: 'cat', 'обо': 'about', контакты: 'contacts'};

    Object.keys(CMD).filter(k => !CMD[k].hidden).forEach(k => {
        const b = document.createElement('button');
        b.className = 'term-chip';
        const strong = document.createElement('b');
        strong.textContent = k;
        const i = document.createElement('i');
        i.textContent = ' · ' + CMD[k].desc;
        b.append(strong, i);
        b.addEventListener('click', () => run(k));
        chips.appendChild(b);
    });

    function setMax(v) {
        maxed = v;
        win.classList.toggle('max', v);
        maxBtn.textContent = v ? '[⤡]' : '[⤢]';
        maxBtn.setAttribute('aria-label', v ? 'Свернуть терминал' : 'Развернуть терминал');
        try {
            localStorage.setItem('v_termmax', v ? '1' : '0');
        } catch (e) {
        }
        if (activePsp) activePsp.resize();
        scroll();
    }

    setMax(maxed);
    maxBtn.addEventListener('click', () => setMax(!maxed));

    function setOpen(v) {
        if (v === open) return;
        open = v;
        btn.classList.toggle('on', v);
        document.dispatchEvent(new CustomEvent('v:term', {detail: {open: v}}));
        if (v) {
            hideHint();
            win.hidden = false;
            win.classList.remove('off');
            win.classList.add('on');
            if (!greeted) {
                greeted = true;
                (async () => {
                    await typePrint('portfolio shell v2.0 · команды ниже кликабельны', 't-dim');
                    await typePrint('hire — предложить работу · help — список команд', 't-dim');
                })();
            }
            setTimeout(() => input.focus(), RM ? 0 : 300);
        } else {
            if (busy) {
                cancelFlag = true;
            }
            if (RM) {
                win.hidden = true;
                win.classList.remove('on');
                return;
            }
            win.classList.remove('on');
            win.classList.add('off');
            setTimeout(() => {
                win.hidden = true;
                win.classList.remove('off');
            }, 250);
        }
    }

    async function run(raw) {
        const cmd = String(raw || '').trim();
        if (!cmd) return;
        echo(cmd);
        hist.push(cmd);
        hIdx = hist.length;
        const parts = cmd.toLowerCase().split(/\s+/);
        let c = parts[0];
        if (ALIAS[c]) c = ALIAS[c];
        const entry = CMD[c];
        if (!entry) {
            print('команда не найдена: ' + c + ' · help', 't-err');
            return;
        }
        if (busy && c !== 'clear') {
            print('подожди, выполняется предыдущая команда… (Ctrl+C — прервать)', 't-dim');
            return;
        }
        busy = true;
        cancelFlag = false;
        win.classList.add('busy');
        try {
            await entry.run(parts[1]);
        } catch (err) {
            if (err === CANCEL) {
                if (activePsp) {
                    activePsp.remove();
                    activePsp = null;
                }
                print('^C', 't-err');
                print('Прервано пользователем.', 't-err');
            } else {
                print('сбой команды: ' + c, 't-err');
            }
        }
        busy = false;
        cancelFlag = false;
        win.classList.remove('busy');
        scroll();
    }

    input.addEventListener('keydown', e => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
            if (busy) {
                e.preventDefault();
                cancelFlag = true;
            }
            return;
        }
        if (e.key === 'Enter') {
            run(input.value);
            input.value = '';
            tabBase = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (hIdx > 0) {
                hIdx--;
                input.value = hist[hIdx] || '';
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (hIdx < hist.length) {
                hIdx++;
                input.value = hist[hIdx] || '';
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            if (!tabBase) tabBase = input.value;
            const m = Object.keys(CMD).filter(x => x.startsWith(tabBase.toLowerCase()));
            if (m.length) {
                input.value = m[tabIdx % m.length];
                tabIdx++;
            }
        } else if (e.key === 'Escape') {
            setOpen(false);
        } else {
            tabBase = '';
            tabIdx = 0;
        }
    });
    win.querySelector('.term-x').addEventListener('click', () => setOpen(false));
    btn.addEventListener('click', () => setOpen(!open));

    document.addEventListener('keydown', e => {
        if (e.repeat) return;
        const tag = e.target.tagName;
        if ((tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') && e.target !== input) return;
        if (e.ctrlKey && (e.key === 'c' || e.key === 'C') && open && busy) {
            e.preventDefault();
            cancelFlag = true;
            return;
        }
        if (e.key === '~' || e.key === '`' || e.key === 'Ё' || e.key === 'ё') {
            e.preventDefault();
            setOpen(!open);
        } else if (e.key === 'Escape' && open && e.target !== input) {
            setOpen(false);
        }
    });
})();