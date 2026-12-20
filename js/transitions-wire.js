/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ связка: Qwen PageTransitions ↔ портфолио из отдельных html ═══ */
(function () {
    const FILES = {
        main: 'index.html',
        about: 'about.html',
        skills: 'skills.html',
        projects: 'projects.html',
        contacts: 'contacts.html',
        konami: 'konami.html'
    };
    const LABELS = {
        main: 'главная',
        about: 'обо мне',
        skills: 'навыки',
        projects: 'проекты',
        contacts: 'контакты',
        konami: 'секрет'
    };
    const PAGE = document.body.dataset.current || document.body.dataset.page;

    /* исходящий переход: разгон шума → тёмная пауза с плашкой канала → развёртка */
    const BASE = {fade: 460, hold: 420, open: 560, marker: true};

    /* приход: экран тёмный, плашка загрузки держится 750 мс, затем проявление */
    const ARRIVE = {fade: 1, hold: 750, open: 560, marker: true};

    /* длина заливки бара плашки = длина тёмной фазы (читает css/fx.css) */
    function setHold(ms) {
        document.documentElement.style.setProperty('--pt-hold', ms + 'ms');
    }

    setHold(BASE.hold);

    let ready = false;
    const fx = PageTransitions.create(Object.assign({
        pages: Object.keys(FILES),
        labels: LABELS,
        navAttr: 'data-page',
        hash: false,
        onSwap(id) {
            /* фаза 2: экран полностью тёмный — меняем страницу */
            if (!ready || id === PAGE) return;
            try {
                sessionStorage.setItem('v_ptnav', id);
            } catch (e) {
            }
            location.href = FILES[id];
        }
    }, BASE));
    ready = true;
    window.fx = fx;

    /* синхронизируем текущую страницу без визуального перехода */
    fx.setConfig({instant: true});
    fx.go(PAGE);
    fx.setConfig(Object.assign({instant: false}, BASE));

    /* единая точка навигации для терминала и футеров */
    function navTo(target) {
        let id = String(target).replace(/\.html$/, '');
        if (id === 'index') id = 'main';
        if (!FILES[id]) id = PAGE;
        setHold(BASE.hold);
        fx.go(id);
    }

    window.navTo = navTo;

    /* клик по своей же вкладке — не перезагружаться */
    document.addEventListener('click', e => {
        const a = e.target.closest('a[data-page]');
        if (a && a.getAttribute('data-page') === PAGE) e.preventDefault();
    }, true);

    /* ссылки-команды без data-page (футеры, [view --projects] и т.п.) */
    document.addEventListener('click', e => {
        const a = e.target.closest('a[data-nav]');
        if (!a || a.hasAttribute('data-page')) return;
        const href = a.getAttribute('href');
        if (!href || href.startsWith('#') || a.target === '_blank') return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navTo(href);
    });

    /* приход на новую страницу: экран уже тёмный (класс pt-arrive из <head>),
       плашка канала с бегущим баром держится hold мс, потом тонкая развёртка */
    const htmlEl = document.documentElement;

    function dropArrive() {
        htmlEl.classList.remove('pt-arrive');
    }

    let navFlag = null, booted = false;
    try {
        navFlag = sessionStorage.getItem('v_ptnav');
        sessionStorage.removeItem('v_ptnav');
        booted = sessionStorage.getItem('v_booted') === '1';
    } catch (e) {
    }
    if (navFlag && booted && !RM) {
        setHold(ARRIVE.hold);
        fx.setConfig(ARRIVE);
        fx.go(PAGE, {force: true});
        /* вуаль модуля непрозрачна с первого кадра — снимаем тёмную заглушку body */
        requestAnimationFrame(() => requestAnimationFrame(dropArrive));
        setTimeout(() => {
            fx.setConfig(BASE);
            setHold(BASE.hold);
        }, ARRIVE.hold + ARRIVE.open + 200);
        setTimeout(dropArrive, 1200);
    } else {
        dropArrive();
    }
})();