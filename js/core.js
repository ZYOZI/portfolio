/* ═══ общая механика всех страниц ═══ */
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGE = document.body.dataset.page;
const PAGE_FILES = ['index.html', 'about.html', 'skills.html', 'projects.html', 'contacts.html', 'konami.html'];
const CHANNELS = [
    'канал 01 · главная',
    'канал 02 · обо мне',
    'канал 03 · навыки',
    'канал 04 · проекты',
    'канал 05 · контакты',
    'канал 06 · konami'
];
const EASE = 'cubic-bezier(.22,1,.36,1)';
let baseTitle = document.title;

function currentFile() {
    return location.pathname.split('/').pop() || 'index.html';
}

function chanIndex(file) {
    const i = PAGE_FILES.indexOf(file);
    return i < 0 ? 0 : i;
}

function measure() {
    document.documentElement.style.setProperty('--hh', $('tabsbar').offsetHeight + 'px');
}

measure();
addEventListener('resize', measure);

/* parallax aurora */
(function () {
    const a = document.querySelector('.aurora');
    let tick = false;
    addEventListener('scroll', () => {
        if (tick || RM) return;
        tick = true;
        requestAnimationFrame(() => {
            a.style.transform = 'translate3d(0,' + (scrollY * -0.05).toFixed(1) + 'px,0)';
            tick = false;
        });
    }, {passive: true});
})();

/* тосты / копирование */
let toastT;

function toast(msg, type) {
    const t = $('toast');
    t.textContent = msg;
    t.className = 'toast show' + (type === 'err' ? ' err' : '');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

async function copyText(t) {
    try {
        await navigator.clipboard.writeText(t);
    } catch {
        const ta = document.createElement('textarea');
        ta.value = t;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
    }
    toast('[ok] скопировано: ' + t);
}

/* ASCII-бары */
const barJobs = new Set();

function animateBar(el, pct) {
    const target = Math.max(0, Math.min(10, Math.round(pct / 10)));
    if (el._t) {
        clearInterval(el._t);
        barJobs.delete(el._t);
        el._t = null;
    }
    const done = '█'.repeat(target) + '░'.repeat(10 - target);
    if (RM || target === 0) {
        el.textContent = done;
        return;
    }
    let cur = 0;
    el.textContent = '░░░░░░░░░░';
    el._t = setInterval(() => {
        cur++;
        el.textContent = '█'.repeat(cur) + '░'.repeat(10 - cur);
        if (cur >= target) {
            clearInterval(el._t);
            barJobs.delete(el._t);
            el._t = null;
        }
    }, 45);
    barJobs.add(el._t);
}

/* кофе */
const CUP = [' ........', ' |      |]', ' \\      /', "  `----'"];
const STEAM = [['  ( (', '   ) )'], ['   ( (', '    ) )'], ['    ) )', '   ( ('], ['   ) )', '  ( (']];
let steamI = 0, brewN = +localStorage.getItem('v_coffee') || 0;

function drawSteam() {
    const el = $('coffeePre');
    if (!el) return;
    el.textContent = STEAM[steamI].join('\n') + '\n' + CUP.join('\n');
    steamI = (steamI + 1) % STEAM.length;
}

function brewLabel() {
    const el = $('brew');
    if (el) el.textContent = 'brew.count = ' + brewN + ';';
}

function brew() {
    brewN++;
    localStorage.setItem('v_coffee', brewN);
    brewLabel();
    const b = $('brew');
    if (b) {
        b.classList.remove('bump');
        void b.offsetWidth;
        b.classList.add('bump');
    }
    setTimeout(drawSteam, 90);
    setTimeout(drawSteam, 180);
    setTimeout(drawSteam, 270);
    if (brewN % 5 === 0) toast('☕ brew.count = ' + brewN + ' — продуктивность растёт');
}

drawSteam();
brewLabel();
if ($('coffeePre')) {
    $('coffeePre').addEventListener('click', brew);
    if (!RM) setInterval(drawSteam, 450);
}

/* ═══ переход «канал NN · имя»: оверлей в HTML, без моргания ═══ */
const overlay = $('transitionOverlay');
const tLabel = $('tLabel');
const tBar = $('tBar');

function resetBar() {
    tBar.style.transition = 'none';
    tBar.style.width = '0';
}

function fillBar() {
    requestAnimationFrame(() => {
        tBar.style.transition = 'width 700ms ' + EASE;
        tBar.style.width = '100%';
    });
}

let navigating = false;

function navTo(href) {
    const file = href.split('/').pop() || 'index.html';
    if (file === currentFile()) return;
    if (RM) {
        location.href = href;
        return;
    }
    if (navigating) return;
    navigating = true;
    try {
        sessionStorage.setItem('v_nav', file);
    } catch (e) {
    }
    tLabel.textContent = '> ' + CHANNELS[chanIndex(file)];
    overlay.removeAttribute('hidden');
    resetBar();
    overlay.classList.add('show');
    fillBar();
    document.documentElement.classList.add('chan-leave');
    setTimeout(() => {
        location.href = href;
    }, 750);
}

document.addEventListener('click', e => {
    const a = e.target.closest('a[data-nav]');
    if (!a) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || a.target === '_blank') return;
    e.preventDefault();
    navTo(href);
});

/* вход на страницу: если пришли из перехода, оверлей уже виден — плавно скрываем */
(function channelIn() {
    let dest = null;
    try {
        dest = sessionStorage.getItem('v_nav');
        sessionStorage.removeItem('v_nav');
    } catch (e) {
    }
    const idx = chanIndex(currentFile());
    if (dest && !RM) {
        tLabel.textContent = '> ' + CHANNELS[idx];
        tBar.style.transition = 'none';
        tBar.style.width = '100%';
        overlay.removeAttribute('hidden');
        overlay.classList.add('show');
        document.documentElement.classList.add('chan-enter');
        requestAnimationFrame(() => requestAnimationFrame(() => {
            overlay.classList.remove('show');
            document.documentElement.classList.remove('chan-enter');
            setTimeout(() => {
                overlay.setAttribute('hidden', '');
                resetBar();
            }, 420);
        }));
    }
})();

/* возврат из bfcache: снимаем оверлей, разблокируем навигацию */
addEventListener('pageshow', e => {
    if (!e.persisted) return;
    navigating = false;
    overlay.classList.remove('show');
    overlay.setAttribute('hidden', '');
    document.documentElement.classList.remove('chan-enter', 'chan-leave');
    resetBar();
});

/* ═══ загрузка: только первый вход за сессию, без вспышки на переходах ═══ */
const SEGS = 22;
(function initBoot() {
    const boot = $('boot');
    let skipped = false;
    try {
        skipped = sessionStorage.getItem('v_booted') === '1';
    } catch (e) {
    }

    function complete() {
        const b = $('build');
        if (b) {
            b.textContent = '✓ build passing';
            b.className = 'st-green';
        }
        try {
            sessionStorage.setItem('v_booted', '1');
        } catch (e) {
        }
        window.V_BOOT_DONE = true;
        document.dispatchEvent(new CustomEvent('v:boot'));
    }

    if (skipped || !boot) {
        if (boot) boot.remove();
        document.documentElement.classList.remove('booting');
        complete();
        return;
    }

    const bar = $('bootBar');
    for (let i = 0; i < SEGS; i++) {
        const s = document.createElement('div');
        s.className = 'seg';
        bar.appendChild(s);
    }
    const segs = bar.children;
    boot.classList.add('run');
    document.documentElement.classList.add('booting');

    let bootSkip = false;
    const skip = () => {
        bootSkip = true;
    };
    boot.addEventListener('click', skip);
    const escB = e => {
        if (e.key === 'Escape') skip();
    };
    addEventListener('keydown', escB);

    (async () => {
        const log = $('bootLog');
        const logs = [[2, '> 起動… ok'], [5, '> loading assets… ok'], [10, '> brewing coffee… ok'], [15, '> compiling portfolio.jar… ok'], [20, '> access granted']];
        for (let p = 0; p < SEGS; p++) {
            if (!bootSkip) await sleep(50 + Math.random() * 140 + (Math.random() < .12 ? 240 : 0));
            segs[p].classList.add('on');
            $('bootPct').textContent = Math.round((p + 1) / SEGS * 100) + '%';
            const l = logs.find(x => x[0] === p);
            if (l) log.textContent = l[1];
        }
        $('bootTitle').textContent = 'CONNECTED';
        await sleep(bootSkip ? 120 : 420);
        removeEventListener('keydown', escB);
        boot.classList.add('done');
        document.documentElement.classList.remove('booting');
        setTimeout(() => boot.remove(), 600);
        complete();
    })();
})();

/* активная вкладка + god mode + счётчик блоков */
document.querySelectorAll('.tab').forEach(t => {
    const on = t.dataset.page === PAGE;
    t.classList.toggle('active', on);
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
});
let god = false;
try {
    god = localStorage.getItem('v_god') === '1';
} catch (e) {
}

function applyGod() {
    $('godBadge').hidden = false;
    $('tabStar').hidden = false;
}

if (god) applyGod();
$('godBadge').addEventListener('click', () => {
    if (god && !RM) runMatrix();
});
if (PAGE !== 'main') {
    const si = $('secind');
    si.hidden = false;
    si.classList.remove('sm-hide');
    si.textContent = 'block ' + (chanIndex(currentFile()) + 1) + '/6';
}

/* спящий режим */
(function idleSleep() {
    const ov = document.createElement('div');
    ov.className = 'idle-ov';
    ov.innerHTML = '<span class="idle-z">z Z</span><span class="idle-t">спящий режим · двинь мышью или нажми клавишу</span>';
    document.body.appendChild(ov);
    let t;

    function wake() {
        ov.classList.remove('on');
        clearTimeout(t);
        t = setTimeout(() => ov.classList.add('on'), 60000);
    }

    ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel'].forEach(ev => addEventListener(ev, wake, {passive: true}));
    wake();
})();

/* resume */
function downloadResume() {
    const c = CONTENT, L = [];
    L.push('='.repeat(46), '  ' + c.name.toUpperCase() + ' — ' + c.role.toUpperCase(), '='.repeat(46), '', 'КОНТАКТЫ');
    if (c.contacts.telegram) L.push('  telegram : ' + c.contacts.telegram);
    L.push('  email    : ' + c.contacts.email, '  github   : ' + c.contacts.github);
    L.push('  локация  : ' + c.job.location, '  формат   : ' + c.job.format, '', 'ОПЫТ');
    L.push('  ' + c.about.experience, '  ' + c.about.education, '', 'О СЕБЕ', '  ' + c.about.text, '', 'НАВЫКИ');
    ['advanced', 'mid', 'basic'].forEach(lv => {
        L.push('  [' + LEVELS[lv].ru + ']');
        CONTENT.skillOrder.filter(id => CONTENT.skills[id].level === lv).forEach(id => {
            const s = c.skills[id];
            L.push('    ' + (s.label + ' ').padEnd(38, '.') + ' ' + s.pct + '%');
        });
    });
    L.push('', 'ПРОЕКТЫ');
    c.projects.forEach(p => L.push('  * ' + p.name + ' [' + p.status + ']', '    ' + p.desc, '    ' + p.stack.join(', '), '    ' + p.repo));
    L.push('', 'СЕЙЧАС', '  ' + c.about.now, '', '— сгенерировано портфолио-терминалом ☕');
    const blob = new Blob([L.join('\n')], {type: 'text/plain;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vladimir_resume.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('[ok] резюме скачано');
}

if ($('dlResume')) $('dlResume').addEventListener('click', e => {
    e.preventDefault();
    downloadResume();
});
document.querySelectorAll('[data-resume]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    downloadResume();
}));

/* будда + matrix */
function buddhaSVG() {
    return '<svg class="buddha-svg" viewBox="0 0 220 224" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="110" cy="92" r="62" stroke="#f2b63c" stroke-opacity=".45" stroke-width="2"/>' +
        '<circle cx="110" cy="92" r="50" stroke="#5eead4" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 10">' +
        '<animateTransform attributeName="transform" type="rotate" from="0 110 92" to="360 110 92" dur="26s" repeatCount="indefinite"/></circle>' +
        '<circle cx="110" cy="30" r="6" fill="#f2b63c"/>' +
        '<circle cx="110" cy="50" r="19" stroke="#e9fbf5" stroke-width="3"/>' +
        '<path d="M89,50 q-5,9 2,15 M131,50 q5,9 -2,15" stroke="#e9fbf5" stroke-width="2.5"/>' +
        '<path d="M100,49 q4,3 8,0 M112,49 q4,3 8,0 M104,59 q6,4 12,0" stroke="#e9fbf5" stroke-width="2" stroke-opacity=".85"/>' +
        '<path d="M80,84 C62,94 56,118 62,140 C66,150 78,154 92,152" stroke="#f2b63c" stroke-width="3"/>' +
        '<path d="M140,84 C158,94 164,118 158,140 C154,150 142,154 128,152" stroke="#f2b63c" stroke-width="3"/>' +
        '<path d="M96,90 C94,116 92,136 88,152 M124,90 C126,116 128,136 132,152 M110,88 L110,142" stroke="#f2b63c" stroke-width="2" stroke-opacity=".55"/>' +
        '<ellipse cx="110" cy="150" rx="18" ry="7" stroke="#e9fbf5" stroke-width="2.5"/>' +
        '<circle cx="103" cy="146" r="3" stroke="#e9fbf5" stroke-width="2"/><circle cx="117" cy="146" r="3" stroke="#e9fbf5" stroke-width="2"/>' +
        '<path d="M46,170 C64,158 156,158 174,170 C186,178 182,190 166,192 L54,192 C38,190 34,178 46,170 Z" stroke="#f2b63c" stroke-width="3" fill="rgba(242,182,60,.08)"/>' +
        '<path d="M62,176 q10,-8 22,-6 M158,176 q-10,-8 -22,-6" stroke="#f2b63c" stroke-width="2" stroke-opacity=".7"/>' +
        '<path d="M36,198 Q46,216 56,198 Q66,216 76,198 Q86,216 96,198 Q106,216 116,198 Q126,216 136,198 Q146,216 156,198 Q166,216 176,198 Q181,208 184,198" stroke="#5eead4" stroke-width="2.5"/>' +
        '<path d="M30,216 L190,216" stroke="#5eead4" stroke-width="1.5" stroke-opacity=".4"/>' +
        '</svg>';
}

let matrixOn = false;

function runMatrix() {
    if (matrixOn) return;
    matrixOn = true;
    const cv = document.createElement('canvas');
    cv.className = 'matrix';
    const crt = document.createElement('div');
    crt.className = 'crt';
    const grant = document.createElement('div');
    grant.className = 'grant';
    grant.innerHTML = buddhaSVG() +
        '<div class="g1">GOD MODE</div>' +
        '<div class="g-jp">七転び八起き</div>' +
        '<div class="g2">семь раз упади — восемь раз поднимись</div>' +
        '<div class="g3">NANAKOROBI YAOKI</div>';
    document.body.append(cv, grant, crt);
    const ctx = cv.getContext('2d'), size = 16;
    let w, h, cols, drops;

    function rs() {
        w = cv.width = innerWidth;
        h = cv.height = innerHeight;
        cols = Math.ceil(w / size);
        drops = Array.from({length: cols}, () => Math.floor(Math.random() * -40));
        ctx.fillStyle = '#030c0c';
        ctx.fillRect(0, 0, w, h);
    }

    rs();
    addEventListener('resize', rs);
    const chars = 'アイウエオカキクケコサシスセソタチツテト0123456789{}[]()<>/=+*;:.$#&%';
    let last = 0, stopped = false;

    function frame(t) {
        if (stopped) return;
        if (t - last > 33) {
            last = t;
            ctx.fillStyle = 'rgba(3,12,12,0.16)';
            ctx.fillRect(0, 0, w, h);
            ctx.font = size + 'px "JetBrains Mono", monospace';
            for (let i = 0; i < cols; i++) {
                const ch = chars[Math.random() * chars.length | 0];
                const y = drops[i] * size;
                ctx.fillStyle = Math.random() < .08 ? '#f2b63c' : (Math.random() < .12 ? '#d9fff6' : '#5eead4');
                ctx.fillText(ch, i * size, y);
                if (y > h && Math.random() > .972) drops[i] = 0;
                drops[i]++;
            }
        }
        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);

    function end() {
        if (stopped) return;
        stopped = true;
        cv.style.opacity = 0;
        grant.style.opacity = 0;
        crt.style.opacity = 0;
        removeEventListener('resize', rs);
        removeEventListener('keydown', esc);
        setTimeout(() => {
            cv.remove();
            grant.remove();
            crt.remove();
            matrixOn = false;
        }, 700);
        toast('[★] god mode сохранён');
    }

    function esc(e) {
        if (e.key === 'Escape') end();
    }

    addEventListener('keydown', esc);
    setTimeout(end, 7000);
}

/* konami code + цифры */
const SEQ = ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'right', 'b', 'a'];
let kIdx = 0;

function feed(tok) {
    if (tok === SEQ[kIdx]) kIdx++;
    else kIdx = tok === SEQ[0] ? 1 : 0;
    if (kIdx === SEQ.length) {
        kIdx = 0;
        unlock();
    }
}

function unlock() {
    god = true;
    localStorage.setItem('v_god', '1');
    applyGod();
    if (RM) toast('[★] god mode: ON'); else runMatrix();
}

document.addEventListener('keydown', e => {
    if (e.repeat) return;
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const map = {ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', b: 'b', a: 'a'};
    const tok = map[e.key] || map[String(e.key).toLowerCase()];
    if (tok) {
        if (PAGE === 'konami' || kIdx > 0) e.preventDefault();
        feed(tok);
    }
    if (/^[1-6]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const f = PAGE_FILES[+e.key - 1];
        if (f && f !== currentFile()) navTo(f);
    }
});

/* what next */
const wnIO = new IntersectionObserver(async es => {
    if (!es[0].isIntersecting) return;
    wnIO.disconnect();
    const el = $('whatnext');
    for (const ch of 'what next?') {
        el.textContent += ch;
        await sleep(RM ? 0 : 60);
    }
}, {threshold: .5});
wnIO.observe($('sec-next') || $('whatnext'));

/* reveals */
const revIO = new IntersectionObserver(es => {
    es.forEach(en => {
        if (en.isIntersecting) {
            en.target.classList.add('in');
            revIO.unobserve(en.target);
        }
    });
}, {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => revIO.observe(el));

/* делегирование */
document.addEventListener('click', e => {
    const cp = e.target.closest('[data-copy]');
    if (cp) {
        copyText(cp.dataset.copy);
        return;
    }
    const cl = e.target.closest('[data-clone]');
    if (cl) {
        copyText('git clone https://' + cl.dataset.clone + '.git');
        return;
    }
    const td = e.target.closest('[data-todo]');
    if (td) {
        e.preventDefault();
        toast('[!] ссылка пока заглушка', 'err');
    }
});

/* статус-бар */
function tick() {
    $('clock').textContent = new Date().toLocaleTimeString('ru-RU', {hour12: false});
}

tick();
setInterval(tick, 1000);
document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? '☕ кофе остывает… вернись' : baseTitle;
});
console.log('%c☕ portfolio.jar — запущен', 'color:#f2b63c;font-size:15px;font-weight:bold');
console.log('%cpsst… ↑ ↑ ↓ ↓ ← → ← → B A', 'color:#5eead4');
console.log('%c七転び八起き', 'color:#f2b63c;font-size:13px');