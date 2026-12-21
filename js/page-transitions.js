/* ═══════════════════════════════════════════════════════════════
ПЕРЕХОДЫ ПО СТРАНИЦАМ · ядро (без зависимостей)
фаза 1  разгон тёмного цифрового шума
фаза 2  экран полностью тёмный — здесь меняется страница
фаза 3  проявление страницы тонкой развёрткой
подключение в портфолио:
const fx = PageTransitions.create({
pages:['main','about','skills','projects','contacts','konami'],
labels:{main:'главная',about:'обо мне',...},
onSwap(){ companionHop(); },
onChange(id){ document.title = titles[id]; }
});
fx.go('about');            // переход
fx.setConfig({fade:240});  // живая настройка
═══════════════════════════════════════════════════════════════ */
(function (global) {
    'use strict';
    const DEFAULTS = {
        pages: [], labels: {},
        pageId: id => 'page-' + id,
        navAttr: 'data-page',
        fade: 240, hold: 150, open: 320,
        noiseMax: 44, pixel: 1, corruption: 3, blocks: 2,
        sweep: true, marker: true, scanlines: true,
        accent: '#5eead4',
        hash: true, keys: true, instant: false, respectReduced: true,
        onSwap: null, onChange: null
    };
    const TILE = 256;
    const tile = document.createElement('canvas');
    tile.width = tile.height = TILE;
    const tctx = tile.getContext('2d', {willReadFrequently: true});
    const timg = tctx.createImageData(TILE, TILE);
    const tbuf = new Uint32Array(timg.data.buffer);

    function rgb(hex) {
        const h = String(hex || '').replace('#', '');
        const s = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
        const n = parseInt(s, 16);
        if (!isFinite(n) || s.length !== 6) return [94, 234, 212];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function tintOf(hex) {
        const c = rgb(hex), m = Math.max(c[0], c[1], c[2]) || 1;
        return [c[0] / m, c[1] / m, c[2] / m];
    }

    /* один кадр цифрового шума: мелкий пиксель, низкая яркость,
    сдвиги строк и макро-блоки вместо телевизионных полос */
    function drawNoise(ctx, w, h, cfg) {
        const max = Math.max(0, Math.min(255, cfg.noiseMax | 0));
        const t = tintOf(cfg.accent);
        for (let i = 0; i < tbuf.length; i++) {
            const v = Math.random() * max | 0;
            tbuf[i] = 0xff000000 | ((v * t[2] | 0) << 16) | ((v * t[1] | 0) << 8) | (v * t[0] | 0);
        }
        tctx.putImageData(timg, 0, 0);
        const p = Math.max(1, cfg.pixel | 0);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.scale(p, p);
        ctx.translate(0, -(Math.random() * TILE | 0));
        ctx.fillStyle = ctx.createPattern(tile, 'repeat');
        ctx.fillRect(0, 0, w / p, h / p + TILE);
        ctx.restore();
        const rows = Math.max(0, cfg.corruption | 0);
        for (let i = 0; i < rows && h > 12; i++) {
            const y = Math.random() * (h - 10) | 0;
            const hh = Math.min(h - y, 2 + (Math.random() * 6 | 0));
            const dx = (Math.random() * 14 - 7) | 0;
            ctx.drawImage(ctx.canvas, 0, y, w, hh, dx, y, w, hh);
        }
        const bl = Math.max(0, cfg.blocks | 0);
        if (bl) {
            const c = rgb(cfg.accent);
            ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',.05)';
            for (let i = 0; i < bl; i++) {
                ctx.fillRect(Math.random() * w | 0, Math.random() * h | 0,
                    8 + (Math.random() * 40 | 0), 2 + (Math.random() * 5 | 0));
            }
        }
    }

    const VEIL_HTML =
        '<canvas class="pt-noise"></canvas>' +
        '<div class="pt-dark"></div>' +
        '<div class="pt-mark"><span class="pt-mark-text"></span>' +
        '<span class="pt-mark-bar"><i></i></span></div>' +
        '<div class="pt-line"></div>';

    function create(options) {
        const cfg = Object.assign({}, DEFAULTS, options || {});
        if (!cfg.pages.length) cfg.pages = ['main'];
        let veil = document.querySelector('.pt-veil');
        if (!veil) {
            veil = document.createElement('div');
            veil.className = 'pt-veil';
            veil.setAttribute('aria-hidden', 'true');
            document.body.appendChild(veil);
        }
        if (!veil.querySelector('.pt-noise')) veil.innerHTML = VEIL_HTML;
        const cv = veil.querySelector('.pt-noise');
        const dark = veil.querySelector('.pt-dark');
        const mark = veil.querySelector('.pt-mark');
        const markText = veil.querySelector('.pt-mark-text');
        const fill = veil.querySelector('.pt-mark-bar i');
        const line = veil.querySelector('.pt-line');
        const ctx = cv.getContext('2d');
        const mql = matchMedia('(prefers-reduced-motion: reduce)');
        let current = null, target = cfg.pages[0];
        let running = false, applied = false, raf = 0, t0 = 0, lastNoise = 0;

        function syncVars() {
            veil.style.setProperty('--pt-ph', cfg.accent);
            veil.style.setProperty('--pt-open', cfg.open + 'ms');
            veil.classList.toggle('pt-no-scan', !cfg.scanlines);
            veil.classList.toggle('pt-no-mark', !cfg.marker);
            veil.classList.toggle('pt-no-sweep', !cfg.sweep);
        }

        function sizeCanvas() {
            cv.width = Math.max(2, innerWidth);
            cv.height = Math.max(2, innerHeight);
        }

        function label(id) {
            return cfg.labels[id] || id;
        }

        function markLabel() {
            const i = cfg.pages.indexOf(target);
            markText.textContent = '> канал 0' + (i + 1) + ' · ' + label(target);
        }

        function instantNow() {
            return cfg.instant || (cfg.respectReduced && mql.matches);
        }

        function applyPage(id) {
            if (cfg.pages.indexOf(id) < 0) id = cfg.pages[0];
            current = id;
            cfg.pages.forEach(p => {
                const el = document.getElementById(cfg.pageId(p));
                if (el) el.hidden = p !== id;
            });
            document.querySelectorAll('[' + cfg.navAttr + ']').forEach(a => {
                const on = a.getAttribute(cfg.navAttr) === id;
                a.classList.toggle('is-active', on);
                if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
            });
            window.scrollTo(0, 0);
            if (cfg.hash && location.hash.slice(1) !== id) {
                try {
                    history.replaceState(null, '', '#' + id);
                } catch (e) {
                    location.hash = id;
                }
            }
            if (typeof cfg.onSwap === 'function') cfg.onSwap(id);
            if (typeof cfg.onChange === 'function') cfg.onChange(id);
        }

        function stop() {
            cancelAnimationFrame(raf);
            raf = 0;
            running = false;
            applied = false;
            veil.style.visibility = 'hidden';
            cv.style.opacity = '0';
            dark.style.opacity = '0';
            mark.classList.remove('on');
            line.classList.remove('run');
            fill.style.width = '0%';
        }

        function frame(now) {
            const t = now - t0;
            const F = Math.max(1, cfg.fade), H = Math.max(0, cfg.hold), O = Math.max(1, cfg.open);
            if (t < F) {
                const k = t / F;
                dark.style.opacity = String(Math.min(1, k * k * 1.25));
                cv.style.opacity = String(Math.sin(Math.min(1, k) * Math.PI) * .5 + .06);
                fill.style.width = Math.round(k * 70) + '%';
                if (now - lastNoise > 34) {
                    lastNoise = now;
                    drawNoise(ctx, cv.width, cv.height, cfg);
                }
            } else {
                if (!applied) {
                    applied = true;
                    applyPage(target);
                    mark.classList.add('on');
                    line.classList.remove('run');
                }
                dark.style.opacity = '1';
                cv.style.opacity = '0.05';
                fill.style.width = '100%';
                if (now - lastNoise > 60) {
                    lastNoise = now;
                    drawNoise(ctx, cv.width, cv.height, cfg);
                }
                if (t >= F + H) {
                    const k = Math.min(1, (t - F - H) / O);
                    dark.style.opacity = String(1 - k);
                    cv.style.opacity = String(.05 * (1 - k));
                    if (k > .06) mark.classList.remove('on');
                    if (cfg.sweep && !line.classList.contains('run')) {
                        void line.offsetWidth;
                        line.classList.add('run');
                    }
                }
            }
            if (t < F + H + O) raf = requestAnimationFrame(frame); else stop();
        }

        function go(id, opts) {
            opts = opts || {};
            if (cfg.pages.indexOf(id) < 0) id = cfg.pages[0];
            if (id === current && !opts.force) return;
            if (instantNow()) {
                stop();
                applyPage(id);
                return;
            }
            target = id;
            markLabel();
            if (running && !applied) return;      // текущий переход подхватит новую цель
            stop();
            target = id;
            markLabel();
            running = true;
            applied = false;
            syncVars();
            sizeCanvas();
            veil.style.visibility = 'visible';
            t0 = performance.now();
            lastNoise = 0;
            raf = requestAnimationFrame(frame);
        }

        function onClick(e) {
            const a = e.target.closest('[' + cfg.navAttr + ']');
            if (!a) return;
            const id = a.getAttribute(cfg.navAttr);
            if (cfg.pages.indexOf(id) < 0) return;
            e.preventDefault();
            go(id);
        }

        function onHash() {
            const id = location.hash.slice(1);
            if (id && cfg.pages.indexOf(id) >= 0 && id !== current) go(id);
        }

        function onKey(e) {
            if (!cfg.keys || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
            const tag = e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            const n = parseInt(e.key, 10);
            if (n >= 1 && n <= cfg.pages.length) {
                e.preventDefault();
                go(cfg.pages[n - 1]);
            }
        }

        function onResize() {
            if (running) sizeCanvas();
        }

        document.addEventListener('click', onClick);
        addEventListener('hashchange', onHash);
        addEventListener('keydown', onKey);
        addEventListener('resize', onResize);
        syncVars();
        applyPage(location.hash.slice(1) || cfg.pages[0]);
        return {
            get current() {
                return current;
            },
            get config() {
                return cfg;
            },
            pages: cfg.pages,
            go,
            preview() {
                go(current, {force: true});
            },
            setConfig(patch) {
                Object.assign(cfg, patch || {});
                syncVars();
            },
            destroy() {
                stop();
                document.removeEventListener('click', onClick);
                removeEventListener('hashchange', onHash);
                removeEventListener('keydown', onKey);
                removeEventListener('resize', onResize);
            }
        };
    }

    global.PageTransitions = {create, defaults: DEFAULTS, drawNoise};
})(window);