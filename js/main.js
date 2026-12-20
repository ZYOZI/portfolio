/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ главная: hero, кот, карточка, стек, точки ═══ */

/* hero: детерминированный старт + страховка от пустых строк */
const cursor = document.createElement('span');
cursor.className = 'cursor';
cursor.textContent = '_';
const HERO_LINES = [
    {el: $('hl3'), ln: 3, segs: [{t: '> '}, {t: 'Hello, World!'}]},
    {el: $('hl4'), ln: 4, segs: [{t: '> '}, {t: 'I am '}, {t: CONTENT.name, c: 'teal glow'}, {t: ', ' + CONTENT.role}]}
];
let heroState = 'idle', heroStarted = false;

function setLnCol(l, c) {
    $('lncol').textContent = 'Ln ' + l + ', Col ' + c;
}

function heroFillInstant() {
    HERO_LINES.forEach(L => {
        L.el.innerHTML = '';
        L.segs.forEach(s => {
            const sp = document.createElement('span');
            if (s.c) sp.className = s.c;
            sp.textContent = s.t;
            L.el.appendChild(sp);
        });
    });
    setLnCol(4, 40);
    $('heroNote').classList.add('show');
    heroState = 'done';
}

async function typeLine(box, segs, lineNo) {
    let typed = 0;
    for (const s of segs) {
        const sp = document.createElement('span');
        if (s.c) sp.className = s.c;
        box.appendChild(sp);
        box.appendChild(cursor);
        for (const ch of s.t) {
            sp.textContent += ch;
            typed++;
            setLnCol(lineNo, typed + 1);
            box.appendChild(cursor);
            await sleep(RM ? 0 : 45 + Math.random() * 70);
        }
    }
}

async function playHero() {
    if (heroState === 'typing') return;
    heroState = 'typing';
    HERO_LINES.forEach(L => {
        L.el.innerHTML = '';
    });
    $('sec-hero').querySelectorAll('.cursor').forEach(c => c.remove());
    $('heroNote').classList.remove('show');
    try {
        HERO_LINES[0].el.appendChild(cursor);
        await sleep(RM ? 0 : 300);
        for (let i = 0; i < HERO_LINES.length; i++) {
            await typeLine(HERO_LINES[i].el, HERO_LINES[i].segs, HERO_LINES[i].ln);
            if (i < HERO_LINES.length - 1) await sleep(RM ? 0 : 420);
        }
        $('heroNote').classList.add('show');
        heroState = 'done';
    } catch (e) {
        heroFillInstant();
    }
}

function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    setTimeout(playHero, 200);
}

$('sec-hero').addEventListener('click', () => {
    if (heroState !== 'typing') playHero();
});
if (window.V_BOOT_DONE) startHero();
else document.addEventListener('v:boot', startHero, {once: true});
setTimeout(startHero, 2600);
setTimeout(() => {
    if (!$('hl3').textContent.trim()) heroFillInstant();
}, 4200);

/* кот */
const CAT_FRAMES = [
    [
        "       /\\>   フ",
        "      |  _   _|",
        "     /` ≡ _x ≡",
        "    /         |",
        "   /    \\     )",
        "  /__|   |  | |",
        " |( \\__  \\_)_)",
        "  \\二っ"
    ],
    [
        "       /\\>   フ゛",
        "      |  _   _|",
        "     /` ≡ _x ≡゛",
        "    /         |",
        "   /    \\     )",
        "  /__|   |  | |",
        " |( \\__  \\_)_)",
        "  \\二っ〜"
    ],
    [
        "       /\\>   フ",
        "      |  _   _|",
        "     /` ≡ _x ≡",
        "    /         |",
        "   /    \\     )",
        "  /__|   |  | |",
        " |( \\__  \\_)_)",
        " 〜\\二っ"
    ]
];
const CAT_PET = [
    "       /\\>   フ゛",
    "      |  ‾   ‾|",
    "     /` ≧ ω ≦",
    "    /         |",
    "   /    \\     )",
    "  /__|   |  | |",
    " |( \\__  \\_)_)",
    "  \\二っ♥"
];
let catFrame = 0, catPet = false;
const catRowEls = [];
(function buildCat() {
    const box = $('catRows');
    CAT_FRAMES[0].forEach(() => {
        const d = document.createElement('span');
        d.className = 'crow2';
        d.style.display = 'block';
        box.appendChild(d);
        catRowEls.push(d);
    });
})();

function renderCat() {
    const f = catPet ? CAT_PET : CAT_FRAMES[catFrame];
    catRowEls.forEach((el, i) => el.textContent = f[i]);
}

renderCat();
if (!RM) {
    setInterval(() => {
        if (!catPet) {
            catFrame = (catFrame + 1) % CAT_FRAMES.length;
            renderCat();
        }
    }, 1100);
    setInterval(() => {
        if (catPet) return;
        const idx = [...Array(catRowEls.length).keys()].sort(() => Math.random() - .5).slice(0, 3);
        idx.forEach(i => {
            const el = catRowEls[i];
            el.classList.add('gl');
            el.style.transform = 'translateX(' + (Math.random() * 12 - 6).toFixed(1) + 'px)';
            if (Math.random() < .5) el.textContent = el.textContent.replace(/[≡\/\\|_]/g, m => Math.random() < .22 ? '░' : m);
        });
        setTimeout(() => idx.forEach(i => {
            catRowEls[i].classList.remove('gl');
            catRowEls[i].style.transform = '';
        }), 130);
        setTimeout(renderCat, 150);
    }, 2600);
}
let petN = +localStorage.getItem('v_pet') || 0;

function petLabel() {
    $('petLabel').textContent = 'pet.count = ' + petN + ';';
}

petLabel();
const PURRS = ['mrrp.', 'purrrrr…', '*смотрит осуждающе*', 'мяууу....', 'にゃ〜'];
$('cat').addEventListener('click', e => {
    petN++;
    localStorage.setItem('v_pet', petN);
    petLabel();
    const b = $('petLabel');
    b.classList.remove('bump');
    void b.offsetWidth;
    b.classList.add('bump');
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = '♥';
    const r = $('catScene').getBoundingClientRect();
    h.style.left = (e.clientX - r.left) + 'px';
    h.style.top = (e.clientY - r.top) + 'px';
    $('catScene').appendChild(h);
    setTimeout(() => h.remove(), 850);
    catPet = true;
    renderCat();
    clearTimeout($('cat')._pt);
    $('cat')._pt = setTimeout(() => {
        catPet = false;
        renderCat();
    }, 1000);
    if (petN % 3 === 0) toast('🐾 ' + PURRS[Math.floor(Math.random() * PURRS.length)]);
});

/* карточка: заголовок больше не дублирует имя из hero */
$('aboutT1').textContent = CONTENT.about.t1;
$('aboutT2').textContent = CONTENT.about.t2;
$('aboutText').textContent = CONTENT.about.text;

/* бегущая строка */
function makeGroup() {
    const g = document.createElement('div');
    g.className = 'mgroup';
    CONTENT.skillOrder.forEach(id => {
        const b = document.createElement('button');
        b.className = 'pill';
        b.dataset.skill = id;
        b.textContent = CONTENT.skills[id].label;
        g.appendChild(b);
    });
    return g;
}

$('mtrack').append(makeGroup(), makeGroup());
$('mtrack').style.animationDuration = (CONTENT.skillOrder.length * 3.6) + 's';
$('mtrack').addEventListener('click', e => {
    const b = e.target.closest('.pill');
    if (b) selectSkill(b.dataset.skill);
});

function selectSkill(id) {
    const s = CONTENT.skills[id];
    document.querySelectorAll('.pill').forEach(p => {
        const on = p.dataset.skill === id;
        p.classList.toggle('active', on);
        p.setAttribute('aria-pressed', on);
    });
    $('skName').textContent = s.label;
    const tag = $('skTag');
    tag.textContent = '// ' + LEVELS[s.level].ru;
    tag.style.color = LEVELS[s.level].color;
    $('skPct').textContent = s.pct + '%';
    $('skDesc').textContent = s.desc;
    animateBar($('skBar'), s.pct);
    const d = $('skillDetail');
    d.classList.remove('pop');
    void d.offsetWidth;
    d.classList.add('pop');
}

selectSkill('spring');

/* точки + индикатор */
const SECS = ['sec-hero', 'sec-cat', 'sec-stack', 'sec-next'];
$('dotsNav').addEventListener('click', e => {
    const d = e.target.closest('.dot');
    if (d) $(d.dataset.sec).scrollIntoView({behavior: 'smooth'});
});
const secIO = new IntersectionObserver(es => {
    es.forEach(en => {
        if (!en.isIntersecting) return;
        const i = SECS.indexOf(en.target.id);
        document.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === i));
        $('secind').textContent = 'block ' + (i + 1) + '/4';
    });
}, {threshold: .55});
SECS.forEach(id => secIO.observe($(id)));