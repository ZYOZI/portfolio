/* ═══ ascii_gallery.bin — слайды ASCII, печать по символам, лайки/просмотры, секрет ═══ */
(function () {
    const panel = document.getElementById('agPanel');
    if (!panel) return;
    const $id = id => document.getElementById(id);
    const frame = $id('agFrame'), artEl = $id('agArt'), titleEl = $id('agTitle'), viewsEl = $id('agViews');
    const prevBtn = $id('agPrev'), nextBtn = $id('agNext'), likeBtn = $id('agLike'), likeN = $id('agLikeN');
    const copyBtn = $id('agCopy'), secretBtn = $id('agSecret'), secretN = $id('agSecretN');
    const RM = window.RM === true;

    const ARTS = [
        {
            id: 'cat', title: 'Кот-программист', art: String.raw`
      /\_/\
     ( o.o )   < код сам себя не напишет.
      > ^ <    < но я помогу. мур.
     /|   |\
    (_|   |_)
     =|___|=
    [_______]
    | ~ ~ ~ |
    |_______|
   review approved by cat`
        },
        {
            id: 'coffee', title: 'Кофе-брейк', art: String.raw`
       ( (
        ) )
     ........
     |      |]
     \      /
       ----
        coffee.exe
        brew.count++
        productivity +10%`
        },
        {
            id: 'duke', title: 'Duke.java', art: String.raw`
         ___
        /   \
        | o |
        \___/
       __| |__
      /  | |  \
         | |
        /   \
       /     \
    Duke says:
        hello, world
    compile once,
        run anywhere`
        },
        {
            id: 'razor', title: 'Рэйзор · путь Тени', art: String.raw`
        _____
       /     \
       | ^ ^ |
       |  -  |
        \___/
      __|   |__
     /  |   |  \
    /   |   |   \
        |   |
       /     \
      /       \
    Regeneration
    от ученика Тени
    до воина`
        },
        {
            id: 'sonechka', title: 'Сонечка', art: String.raw`
      ___     ___
     /   \   /   \
    |     \ /     |
    |      V      |
     \           /
      \         /
       \       /
        \     /
         \   /
          \ /
           V
    Сонечка ♥
     самый тёплый
    коммит в репо`
        },
        {
            id: 'kullervo', title: 'Куллерво', art: String.raw`
      /\   /\
     /  \ /  \
     |  / \  |
     | | O | |
     |  \ /  |
      \  |  /
       \ | /
        \|/
    KULLERVO
    warframe.mem
    обожаю куллерво!`
        },
        {
            id: 'crt', title: 'CRT-терминал', art: String.raw`
    ______________
    |  __________  |
    | |          | |
    | | > hello_ | |
    | |          | |
    | |__________| |
    |______________|
      \________/
    phosphor glow
    scanlines on
    этот сайт`
        },
        {
            id: 'secret', title: 'Секрет найден', secret: true, art: String.raw`
       ====================
        =  СЕКРЕТ НАЙДЕН!  =
       ====================
       \ o /   Володя
        | |    передаёт
        / \    привет!
               
      Ты долистал до конца.
      кофе с тебя:3
      ====================}`
        }];

    let unlocked = false, secretClicks = 0, idx = 0, typeRaf = 0;
    let views = {}, likes = {}, mine = {};
    try {
        unlocked = localStorage.getItem('v_ag_secret') === '1';
    } catch (e) {
    }
    try {
        secretClicks = +localStorage.getItem('v_ag_secretclicks') || 0;
    } catch (e) {
    }
    try {
        views = JSON.parse(localStorage.getItem('v_ag_views') || '{}');
    } catch (e) {
    }
    try {
        likes = JSON.parse(localStorage.getItem('v_ag_likes') || '{}');
    } catch (e) {
    }
    try {
        mine = JSON.parse(localStorage.getItem('v_ag_mine') || '{}');
    } catch (e) {
    }
    const save = (k, v) => {
        try {
            localStorage.setItem(k, JSON.stringify(v));
        } catch (e) {
        }
    };
    const visible = () => ARTS.filter(a => !a.secret || unlocked);
    const cur = () => ARTS[idx];

    function typeArt(text) {
        cancelAnimationFrame(typeRaf);
        if (RM) {
            artEl.textContent = text;
            return;
        }
        let i = 0;
        const per = Math.max(3, Math.round(text.length / 80));
        artEl.textContent = '';
        const step = () => {
            i = Math.min(text.length, i + per);
            artEl.textContent = text.slice(0, i);
            if (i < text.length) typeRaf = requestAnimationFrame(step);
        };
        typeRaf = requestAnimationFrame(step);
    }

    function finishType() {
        cancelAnimationFrame(typeRaf);
        artEl.textContent = cur().art;
    }

    function render() {
        const a = cur();
        const list = visible();
        const n = list.indexOf(a) + 1;
        titleEl.textContent = '[' + n + '/' + list.length + '] ' + a.title;
        views[a.id] = (views[a.id] || 0) + 1;
        save('v_ag_views', views);
        viewsEl.textContent = 'views: ' + views[a.id];
        artEl.classList.toggle('ag-secret-art', !!a.secret);
        likeN.textContent = likes[a.id] || 0;
        likeBtn.setAttribute('aria-pressed', mine[a.id] ? 'true' : 'false');
        likeBtn.firstChild.textContent = mine[a.id] ? '♥ ' : '♡ ';
        typeArt(a.art);
    }

    function go(dir) {
        const list = visible();
        const pos = list.indexOf(cur());
        idx = ARTS.indexOf(list[(pos + dir + list.length) % list.length]);
        render();
    }

    function unlockSecret(msg) {
        if (unlocked) return;
        unlocked = true;
        try {
            localStorage.setItem('v_ag_secret', '1');
        } catch (e) {
        }
        secretBtn.classList.add('done');
        secretBtn.innerHTML = '★ secret';
        secretBtn.disabled = true;
        idx = ARTS.findIndex(a => a.secret);
        render();
        if (window.toast) toast(msg || '[★] Секретный арт разблокирован!');
    }

    prevBtn.addEventListener('click', () => go(-1));
    nextBtn.addEventListener('click', () => go(1));
    frame.addEventListener('click', finishType);
    likeBtn.addEventListener('click', () => {
        const a = cur();
        if (mine[a.id]) {
            mine[a.id] = false;
            likes[a.id] = Math.max(0, (likes[a.id] || 1) - 1);
        } else {
            mine[a.id] = true;
            likes[a.id] = (likes[a.id] || 0) + 1;
        }
        save('v_ag_likes', likes);
        save('v_ag_mine', mine);
        likeN.textContent = likes[a.id];
        likeBtn.setAttribute('aria-pressed', mine[a.id] ? 'true' : 'false');
        likeBtn.firstChild.textContent = mine[a.id] ? '♥ ' : '♡ ';
    });
    copyBtn.addEventListener('click', async () => {
        const text = cur().art;
        try {
            await navigator.clipboard.writeText(text);
        } catch (e) {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        if (window.toast) toast('[ok] ASCII «' + cur().title + '» скопирован в буфер');
    });
    secretBtn.addEventListener('click', () => {
        if (unlocked) return;
        secretClicks++;
        try {
            localStorage.setItem('v_ag_secretclicks', String(secretClicks));
        } catch (e) {
        }
        secretN.textContent = Math.min(10, secretClicks);
        if (secretClicks >= 10) unlockSecret('[★] 10 кликов — секретный арт твой!');
    });

    /* стрелки только когда курсор/фокус над галереей — не ломают Konami-код страницы */
    document.addEventListener('keydown', e => {
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (!(panel.matches(':hover') || panel.contains(document.activeElement))) return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            e.stopPropagation();
            go(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            e.stopPropagation();
            go(1);
        }
    }, true);

    /* секрет по Konami-коду страницы (god mode) + редкий случайный дроп */
    setInterval(() => {
        let god = false;
        try {
            god = localStorage.getItem('v_god') === '1';
        } catch (e) {
        }
        if (god && !unlocked) unlockSecret('[★] Konami-код принят — секретный арт открыт!');
    }, 1200);
    const origGo = go;
    go = function (dir) {
        origGo(dir);
        if (!unlocked && Math.random() < .02) unlockSecret('[★] Случайная находка: секретный арт выпал сам!');
    };

    if (unlocked) {
        secretBtn.classList.add('done');
        secretBtn.innerHTML = '★ secret';
        secretBtn.disabled = true;
    } else secretN.textContent = Math.min(10, secretClicks);
    render();
})();