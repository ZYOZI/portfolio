/* ═══ интерактивный терминал: клавиша ~ или кнопка >_ ═══ */
(function () {
    const CMDS = ['help', 'whoami', 'ls', 'open about', 'open skills', 'open projects', 'open contacts', 'open konami', 'resume', 'coffee', 'pet', 'god', 'clear', 'exit'];
    const FILES = {
        main: 'index.html',
        about: 'about.html',
        skills: 'skills.html',
        projects: 'projects.html',
        contacts: 'contacts.html',
        konami: 'konami.html'
    };
    const hist = [];
    let hIdx = 0, open = false, greeted = false, tabIdx = 0, tabBase = '';

    const win = document.createElement('div');
    win.className = 'term';
    win.hidden = true;
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'Терминал портфолио');
    win.innerHTML = '<div class="term-head"><span class="term-title">портфолио · shell</span>' + '<span class="term-hint">нажми команду ниже · Tab — дополнить · ↑↓ — история · Esc — закрыть</span>' + '<button class="term-x" aria-label="Закрыть терминал">[x]</button></div>' + '<div class="term-log"></div>' + '<div class="term-chips"></div>' + '<div class="term-line"><span class="term-ps">PS portfolio&gt;</span>' + '<input type="text" autocomplete="off" spellcheck="false" aria-label="Команда терминала"></div>';
    document.body.appendChild(win);
    const log = win.querySelector('.term-log');
    const chips = win.querySelector('.term-chips');
    const input = win.querySelector('.term-line input');

    const btn = document.createElement('button');
    btn.className = 'term-btn';
    btn.textContent = '>_ терм';
    btn.title = 'Терминал (клавиша ~)';
    const clock = $('clock');
    clock.parentNode.insertBefore(btn, clock);

    CMDS.forEach(c => {
        const b = document.createElement('button');
        b.className = 'term-chip';
        b.textContent = c;
        b.addEventListener('click', () => run(c));
        chips.appendChild(b);
    });

    function print(txt, cls) {
        const d = document.createElement('div');
        d.className = 't-out' + (cls ? ' ' + cls : '');
        d.textContent = txt;
        log.appendChild(d);
        log.scrollTop = log.scrollHeight;
    }

    function echo(cmd) {
        const d = document.createElement('div');
        d.className = 't-echo';
        d.textContent = 'PS portfolio> ' + cmd;
        log.appendChild(d);
    }

    function setOpen(v) {
        open = v;
        win.hidden = !v;
        btn.classList.toggle('on', v);
        if (v) {
            if (!greeted) {
                greeted = true;
                print('portfolio shell · команды ниже кликабельны, печатать не обязательно', 't-dim');
                print('help — список команд', 't-dim');
            }
            input.focus();
        }
    }

    function run(raw) {
        const cmd = raw.trim();
        if (!cmd) return;
        echo(cmd);
        hist.push(cmd);
        hIdx = hist.length;
        const parts = cmd.toLowerCase().split(/\s+/);
        const c = parts[0], arg = parts[1];
        switch (c) {
            case 'help':
                print(CMDS.join(' · '));
                break;
            case 'whoami':
                print(CONTENT.name + ' — ' + CONTENT.role);
                print(CONTENT.about.experience);
                print('сейчас: ' + CONTENT.about.now);
                break;
            case 'ls':
                print(Object.values(FILES).join('  '));
                break;
            case 'open': {
                const f = FILES[arg];
                if (!f) {
                    print('usage: open main|about|skills|projects|contacts|konami', 't-err');
                    break;
                }
                print('открываю ' + arg + '…', 't-ok');
                setTimeout(() => {
                    if (typeof navTo === 'function') navTo(f); else location.href = f;
                }, 260);
                break;
            }
            case 'resume':
                downloadResume();
                print('vladimir_resume.txt скачан', 't-ok');
                break;
            case 'coffee':
                brew();
                print('☕ brew.count = ' + (+localStorage.getItem('v_coffee') || 0), 't-ok');
                break;
            case 'pet': {
                const cat = $('cat');
                if (cat) {
                    cat.click();
                    print('mrrp.', 't-ok');
                } else print('кот живёт на главной: open main', 't-dim');
                break;
            }
            case 'god':
                if (localStorage.getItem('v_god') === '1') {
                    print('god mode: ON', 't-ok');
                    if (typeof runMatrix === 'function' && !RM) runMatrix();
                } else print('access denied. попробуй ↑ ↑ ↓ ↓ ← → ← → B A', 't-err');
                break;
            case 'clear':
                log.innerHTML = '';
                break;
            case 'exit':
                setOpen(false);
                break;
            default:
                print('команда не найдена: ' + c + ' · help', 't-err');
        }
        log.scrollTop = log.scrollHeight;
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
            const m = CMDS.filter(x => x.startsWith(tabBase.toLowerCase()));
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