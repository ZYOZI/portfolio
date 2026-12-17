/* ═══ konami ═══ */

/* японские глазки */
const eyes = [];
(function buildEyes() {
    [150, 108, 178].forEach(w => {
        const wrap = document.createElement('div');
        wrap.className = 'eyejp';
        wrap.style.width = w + 'px';
        wrap.innerHTML =
            '<svg viewBox="-42 0 284 120" width="100%" aria-hidden="true">' +
            '<circle cx="-20" cy="60" r="10" fill="#e9fbf5"/>' +
            '<circle cx="222" cy="60" r="10" fill="#e9fbf5"/>' +
            '<path d="M14,60 Q100,-16 186,60 Q100,136 14,60 Z" fill="#e9fbf5" stroke="#2b8f83" stroke-width="2"/>' +
            '<circle cx="100" cy="60" r="30" fill="#030c0c"/>' +
            '<g class="pupiljp"><circle cx="100" cy="60" r="17" fill="#e9fbf5"/><circle cx="94" cy="54" r="4" fill="#5eead4"/></g>' +
            '</svg>';
        $('eyesRow').appendChild(wrap);
        eyes.push({wrap, pupil: wrap.querySelector('.pupiljp')});
    });
})();
let lastMove = 0;

function lookAt(x, y) {
    eyes.forEach(({wrap, pupil}) => {
        const r = wrap.getBoundingClientRect();
        if (!r.width) return;
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const ang = Math.atan2(y - cy, x - cx);
        const dist = Math.min(11, Math.hypot(x - cx, y - cy) / 14);
        pupil.setAttribute('transform', 'translate(' + (Math.cos(ang) * dist).toFixed(1) + ' ' + (Math.sin(ang) * dist * .6).toFixed(1) + ')');
    });
}

addEventListener('mousemove', e => {
    lastMove = Date.now();
    lookAt(e.clientX, e.clientY);
});
addEventListener('touchmove', e => {
    lastMove = Date.now();
    const t = e.touches[0];
    lookAt(t.clientX, t.clientY);
}, {passive: true});
setInterval(() => {
    if (Date.now() - lastMove > 3000) {
        const r = $('eyesRow').getBoundingClientRect();
        lookAt(r.left + Math.random() * r.width, r.top + Math.random() * r.height);
    }
    if (Math.random() < .55) {
        const {wrap} = eyes[Math.floor(Math.random() * eyes.length)];
        wrap.classList.add('blink');
        setTimeout(() => wrap.classList.remove('blink'), 140);
    }
}, 1600);

/* warframe frame */
function wfRender() {
    const data = localStorage.getItem('v_wf');
    const cap = localStorage.getItem('v_wfcap') || '';
    if (data) {
        $('wfImg').src = data;
        $('wfImg').hidden = false;
        $('wfPh').hidden = true;
        $('wfCap').textContent = cap || '// без подписи';
        $('wfCapBtn').hidden = false;
        $('wfXBtn').hidden = false;
    } else {
        $('wfImg').hidden = true;
        $('wfPh').hidden = false;
        $('wfCap').textContent = '';
        $('wfCapBtn').hidden = true;
        $('wfXBtn').hidden = true;
    }
}

function wfLoad(file) {
    if (!file || !file.type.startsWith('image/')) {
        toast('[err] это не картинка', 'err');
        return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
        toast('[err] больше 2.5 МБ — сожми картинку', 'err');
        return;
    }
    const fr = new FileReader();
    fr.onload = () => {
        try {
            localStorage.setItem('v_wf', fr.result);
        } catch {
            toast('[err] не влезло в память браузера — картинка поменьше', 'err');
            return;
        }
        wfRender();
        toast('[ok] мем принят. lotus одобряет');
    };
    fr.readAsDataURL(file);
}

$('wfFrame').addEventListener('click', () => $('wfFile').click());
$('wfFile').addEventListener('change', e => wfLoad(e.target.files[0]));
['dragover', 'dragenter'].forEach(ev => $('wfFrame').addEventListener(ev, e => {
    e.preventDefault();
    $('wfFrame').classList.add('over');
}));
['dragleave', 'drop'].forEach(ev => $('wfFrame').addEventListener(ev, e => {
    e.preventDefault();
    $('wfFrame').classList.remove('over');
}));
$('wfFrame').addEventListener('drop', e => wfLoad(e.dataTransfer.files[0]));
$('wfCapBtn').addEventListener('click', () => {
    const cur = localStorage.getItem('v_wfcap') || '';
    const v = prompt('Подпись к мему:', cur);
    if (v !== null) {
        localStorage.setItem('v_wfcap', v);
        wfRender();
    }
});
$('wfXBtn').addEventListener('click', () => {
    localStorage.removeItem('v_wf');
    localStorage.removeItem('v_wfcap');
    wfRender();
    toast('[ok] мем удалён');
});
wfRender();

/* typer */
(async function typer() {
    const el = $('typerText');
    let i = 0;
    for (; ;) {
        const ph = PHRASES[i % PHRASES.length];
        for (const ch of ph) {
            el.textContent += ch;
            await sleep(RM ? 0 : 42);
        }
        await sleep(2300);
        while (el.textContent.length) {
            el.textContent = el.textContent.slice(0, -1);
            await sleep(RM ? 0 : 16);
        }
        await sleep(350);
        i++;
    }
})();

/* cake */
let cakeTaken = false;
$('cakeBtn').addEventListener('click', () => {
    if (!cakeTaken) {
        cakeTaken = true;
        $('cakeBtn').textContent = '[ ☕ take the coffee ]';
        toast('The cake is a lie. But the coffee is real.');
    } else brew();
});

/* danger */
let pressed = 0;
$('dangerBtn').addEventListener('click', () => {
    pressed++;
    $('dangerCount').textContent = 'pressed: ' + pressed;
    const z = $('dangerZone').getBoundingClientRect(), b = $('dangerBtn').getBoundingClientRect();
    $('dangerBtn').style.left = (b.width / 2 + Math.random() * Math.max(1, z.width - b.width)) + 'px';
    $('dangerBtn').style.top = (b.height / 2 + Math.random() * Math.max(1, z.height - b.height)) + 'px';
    if (pressed === 3) toast('серьёзно?');
    if (pressed === 5) toast('я предупреждал');
    if (pressed === 7) {
        document.body.classList.add('quake');
        setTimeout(() => document.body.classList.remove('quake'), 450);
        toast('любопытство — это баг');
    }
});

/* скрытый вход */
let secretTaps = 0;
$('secretHead').addEventListener('click', () => {
    secretTaps++;
    if (secretTaps >= 10) {
        secretTaps = 0;
        unlock();
    }
});