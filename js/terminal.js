/* ═══ терминал: загрузка, цвета, кнопки, команды, разворот на весь экран ═══ */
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
    const hist = [];
    let hIdx = 0, open = false, busy = false, greeted = false, tabIdx = 0, tabBase = '';
    let maxed = false;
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
        '<span class="term-hint">нажми команду ниже · Tab — дополнить · ↑↓ — история · Esc — закрыть</span>' +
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

    async function task(label, ms) {
        const d = print('', 't-load');
        let i = 0;
        const t = setInterval(() => {
            d.textContent = SPIN[i++ % SPIN.length] + ' ' + label + '…';
            scroll();
        }, 80);
        await sleep(RM ? 0 : ms);
        clearInterval(t);
        d.className = 't-out t-ok';
        d.textContent = '✓ ' + label + ' — готово за ' + (ms / 1000).toFixed(1) + ' с';
        scroll();
    }

    async function typePrint(txt, cls) {
        const d = print('', cls);
        const cur = document.createElement('span');
        cur.className = 't-cursor';
        cur.textContent = '_';
        d.appendChild(cur);
        for (const ch of txt) {
            cur.insertAdjacentText('beforebegin', ch);
            scroll();
            await sleep(RM ? 0 : 14);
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
        const n = Math.round(pct / 10);
        return '█'.repeat(n) + '░'.repeat(10 - n);
    }

    /* ── команды ── */
    const CMD = {
        about: {
            desc: 'обо мне', run: async () => {
                await task('обо мне', 300);
                kv('имя', CONTENT.name);
                kv('роль', CONTENT.role, 'teal');
                kv('опыт', CONTENT.about.experience);
                kv('вуз', CONTENT.about.education);
                print('');
                print(CONTENT.about.text);
                print('');
                kv('сейчас', CONTENT.about.now, 'gold');
                actions([
                    ['открыть страницу About', () => go('about.html')],
                    ['скачать резюме', () => downloadResume(), 'gold']
                ]);
            }
        },
        skills: {
            desc: 'навыки', run: async () => {
                await task('навыки', 400);
                ['advanced', 'mid', 'basic'].forEach(lv => {
                    const ids = CONTENT.skillOrder.filter(id => CONTENT.skills[id].level === lv);
                    print('');
                    print(LEVELS[lv].dir + '  // ' + LEVELS[lv].ru + ' · ' + ids.length, 't-head');
                    ids.slice(0, 8).forEach(id => {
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
                    });
                    if (ids.length > 8) print('  …ещё ' + (ids.length - 8) + ' на странице Skills', 't-dim');
                });
                scroll();
                actions([['открыть страницу Skills', () => go('skills.html')]]);
            }
        },
        projects: {
            desc: 'проекты', run: async () => {
                await task('проекты', 300);
                CONTENT.projects.forEach(p => {
                    print('');
                    print('~/projects/' + p.name + '  [' + p.status + ']', 't-head');
                    print(p.desc);
                    kv('стек', p.stack.join(', '), 'teal');
                    kv('repo', p.repo);
                });
                actions([
                    ['открыть страницу Projects', () => go('projects.html')],
                    ['открыть GitHub', () => window.open('https://' + CONTENT.contacts.github, '_blank', 'noopener')]
                ]);
            }
        },
        contacts: {
            desc: 'контакты', run: async () => {
                await task('контакты', 400);
                kv('email', CONTENT.contacts.email, 'teal');
                if (CONTENT.contacts.telegram) kv('telegram', CONTENT.contacts.telegram, 'teal');
                kv('github', CONTENT.contacts.github, 'teal');
                kv('локация', CONTENT.job.location);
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
                await task('резюме', 200);
                downloadResume();
                print('vladimir_resume.txt — сохранён в загрузки', 't-ok');
                actions([['скачать ещё раз', () => downloadResume(), 'gold']]);
            }
        },
        coffee: {
            desc: 'сварить кофе', run: async () => {
                await task('кофе', 500);
                brew();
                print('☕ кофе готов. продуктивность +10%', 't-ok');
                kv('brew.count', String(+localStorage.getItem('v_coffee') || 0), 'gold');
                actions([['сварить ещё', () => run('coffee')]]);
            }
        },
        cat: {
            desc: 'позвать кота', run: async () => {
                await task('кот', 250);
                const el = $('acat') || $('cat');
                if (el) el.click();
                print(CAT_ART, 't-ok');
                print('mrrp. кот пришёл и требует внимания');
                kv('pet.count', String(+localStorage.getItem('v_pet') || 0), 'gold');
                actions([['позвать ещё', () => run('cat')]]);
            }
        },
        hire: {
            desc: 'предложить работу', run: async () => {
                await task('проверка прав', 300);
                print('ACCESS GRANTED', 't-huge');
                print(CONTENT.short + ' открыт к предложениям: ' + CONTENT.contacts.email);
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
                print('команды (можно нажимать кнопки внизу):');
                Object.keys(CMD).forEach(k => print('  ' + k.padEnd(10, ' ') + ' — ' + CMD[k].desc, 't-dim'));
                print('Tab — дополнить · ↑↓ — история · ~ или Esc — закрыть · [⤢] — на весь экран', 't-dim');
            }
        },
        clear: {
            desc: 'очистить экран', run: async () => {
                log.innerHTML = '';
            }
        },
        whoami: {
            desc: 'кто я', hidden: true, run: async () => {
                print(CONTENT.name + ' — ' + CONTENT.role);
                print(CONTENT.about.experience);
                kv('сейчас', CONTENT.about.now, 'gold');
            }
        },
        ls: {
            desc: 'список страниц', hidden: true, run: async () => {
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
                print('открываю ' + arg + '…', 't-ok');
                setTimeout(() => go(f), 320);
            }
        },
        god: {
            desc: 'god mode', hidden: true, run: async () => {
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
    const ALIAS = {pet: 'cat', 'обо': 'about', контакты: 'contacts', 简历: 'resume'};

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
            print('подожди, выполняется предыдущая команда…', 't-dim');
            return;
        }
        busy = true;
        win.classList.add('busy');
        try {
            await entry.run(parts[1]);
        } catch (err) {
            print('сбой команды: ' + c, 't-err');
        }
        busy = false;
        win.classList.remove('busy');
        scroll();
    }

    input.addEventListener('keydown', e => {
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
        if (e.key === '~' || e.key === '`' || e.key === 'Ё' || e.key === 'ё') {
            e.preventDefault();
            setOpen(!open);
        } else if (e.key === 'Escape' && open && e.target !== input) {
            setOpen(false);
        }
    });
})();