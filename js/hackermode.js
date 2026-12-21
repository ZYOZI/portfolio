/* ═══ hacker_mode.ko — Matrix-захват: горизонтальный бегущий код, фейковый взлом, OVERDRIVE ═══ */
(function () {
    const panel = document.getElementById('hmPanel');
    if (!panel) return;
    const $id = id => document.getElementById(id);
    const btn = $id('hmBtn'), muteBtn = $id('hmMute'), stateEl = $id('hmState'), timerEl = $id('hmTimer'),
        fill = $id('hmFill');
    const RM = window.RM === true;
    const TOTAL = 20000, TOTAL_OVER = 9000;

    let active = false, over = false, muted = false;
    let rain = null, rctx = null, raf = 0, flick = null, win = null, log = null;
    let timers = [], t0 = 0, total = TOTAL, actTimes = [];
    let actx = null, master = null;
    try {
        muted = localStorage.getItem('v_hm_mute') === '1';
    } catch (e) {
    }

    /* строки кода: Java проекта, SQL/pgvector, shell и kernel-C как на референсе */
    const CODE_LINES = [
        'public class RegenerationGame extends ApplicationAdapter {',
        '    private SpriteBatch batch; private OrthographicCamera cam;',
        '    @Override public void create() { batch = new SpriteBatch(); }',
        '    world = new TmxMapLoader().load("maps/testMir1.tmx");',
        '    renderer = new OrthogonalTiledMapRenderer(world, 1 / 16f);',
        '    cam.setToOrtho(false, Gdx.graphics.getWidth(), Gdx.graphics.getHeight());',
        '    if (Gdx.input.isKeyPressed(Input.Keys.W)) player.move(Direction.UP);',
        '    while (alive) { tick(); render(); coffee.sip(); }',
        '    kafkaTemplate.send("portfolio.events", new Event("deploy", Instant.now()));',
        '    @KafkaListener(topics = "portfolio.events") public void on(Event e) {',
        '    SELECT p.id, p.name FROM projects p WHERE p.status = \'production\';',
        '    CREATE INDEX idx_skills_level ON skills(level) INCLUDE (pct);',
        '    EXPLAIN ANALYZE SELECT * FROM embeddings ORDER BY vec <=> $1 LIMIT 8;',
        '    float[] emb = ollama.embed("nomic-embed-text", chunk);',
        '    pgvector.store(chunkId, emb); // cosine distance',
        '    Exception in thread "main" java.lang.StackOverflowError',
        '    at Snake.move(Snake.java:42)',
        '    // TODO: sleep(8 * HOURS);',
        'struct group_info *groups_alloc(int gidsetsize) {',
        '    nblocks = (gidsetsize + NGROUPS_PER_BLOCK - 1) / NGROUPS_PER_BLOCK;',
        '    nblocks = nblocks ? : 1;',
        '    group_info = kmalloc(sizeof(*group_info) + nblocks*sizeof(gid_t *), GFP_USER);',
        '    if (!group_info) return NULL;',
        '    group_info->ngroups = gidsetsize; group_info->nblocks = nblocks;',
        '    atomic_set(&group_info->usage, 1);',
        '    if (gidsetsize <= NGROUPS_SMALL) group_info->blocks[0] = group_info->small_block;',
        '    else { for (i = 0; i < nblocks; i++) { gid_t *b; b = (void *)__get_free_page(GFP_USER);',
        '    if (!b) goto out_undo_partial_alloc;',
        '    group_info->blocks[i] = b; } }',
        '    goto out_undo_partial_alloc;',
        '$ ./gradlew lwjgl3:run --offline',
        '$ git rebase -i HEAD~7 && git push --force-with-lease',
        '$ docker compose up -d postgres kafka ollama',
        '$ kubectl rollout status deploy/portfolio -n prod',
        '[OK] bypassing firewall... 0.003s',
        '[OK] decrypting portfolio.db... AES-256-GCM',
        '[OK] accessing secret files... /konami/secret.txt',
        '> ACCESS GRANTED. Welcome, Neo.'
    ];

    const SEQ = [
        {t: '> connecting to zyozi.github.io...', d: 420},
        {t: '> bypassing firewall... [OK]', d: 520, ok: true},
        {t: '> decrypting portfolio.db... [OK]', d: 620, ok: true},
        {t: '> accessing secret files... [OK]', d: 520, ok: true},
        {t: '> public class Neo implements Hacker { overrideReality(); }', d: 420, code: true},
        {t: '> ACCESS GRANTED. Welcome, Neo.', d: 380, ok: true, grant: true}
    ];

    function later(fn, ms) {
        timers.push(setTimeout(fn, ms));
    }

    function clearTimers() {
        timers.forEach(clearTimeout);
        timers = [];
    }

    /* звук печати */
    function ensureAudio() {
        if (actx) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
        master = actx.createGain();
        master.gain.value = muted ? 0 : .06;
        master.connect(actx.destination);
    }

    function blip() {
        if (!actx || muted || actx.state !== 'running') return;
        const t = actx.currentTime;
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(900 + Math.random() * 700, t);
        g.gain.setValueAtTime(.5, t);
        g.gain.exponentialRampToValueAtTime(.001, t + .035);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + .05);
    }

    function paintMute() {
        muteBtn.textContent = muted ? 'SND OFF' : 'SND ON';
        muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
        if (master) master.gain.value = muted ? 0 : .06;
    }

    muteBtn.addEventListener('click', () => {
        muted = !muted;
        try {
            localStorage.setItem('v_hm_mute', muted ? '1' : '0');
        } catch (e) {
        }
        paintMute();
    });
    paintMute();

    /* ── горизонтальный бегущий код: слева направо, очень быстро ── */
    const ROW_H = 20, BASE_SPEED = 1200;
    let rows = [];

    function buildRows() {
        rows = [];
        const n = Math.ceil(rain.height / ROW_H);
        for (let i = 0; i < n; i++) {
            const size = Math.random() < .18 ? 16 : 13;
            const line = CODE_LINES[Math.random() * CODE_LINES.length | 0];
            rctx.font = size + 'px "JetBrains Mono", monospace';
            const w = rctx.measureText(line).width;
            rows.push({
                y: i * ROW_H + size,
                line, size, w,
                gap: 60 + Math.random() * 220,
                x: Math.random() * (rain.width + w),
                speed: BASE_SPEED * (.6 + Math.random() * .9),
                alpha: .22 + Math.random() * .73,
                ghost: Math.random() < .4
            });
        }
    }

    function drawRows(dt) {
        rctx.fillStyle = '#000';
        rctx.fillRect(0, 0, rain.width, rain.height);
        const mult = over ? 2 : 1;
        for (const r of rows) {
            r.x += r.speed * mult * dt;
            const total = r.w + r.gap;
            r.x = ((r.x % total) + total) % total;
            const dx = r.x - r.w;
            rctx.font = r.size + 'px "JetBrains Mono", monospace';
            if (r.ghost) {
                rctx.fillStyle = 'rgba(0,136,34,' + (r.alpha * .4).toFixed(2) + ')';
                rctx.fillText(r.line, dx + 4, r.y + 3);
                rctx.fillText(r.line, dx + 4 + total, r.y + 3);
            }
            rctx.fillStyle = 'rgba(0,255,65,' + r.alpha.toFixed(2) + ')';
            rctx.fillText(r.line, dx, r.y);
            rctx.fillText(r.line, dx + total, r.y);
            if (over && Math.random() < .02) r.x += Math.random() * 200;
        }
    }

    function startRain() {
        rain = document.createElement('canvas');
        rain.className = 'hm-rain';
        document.body.appendChild(rain);
        rctx = rain.getContext('2d');
        const rs = () => {
            rain.width = innerWidth;
            rain.height = innerHeight;
            buildRows();
            if (RM) drawRows(0);
        };
        rs();
        addEventListener('resize', rs);
        rain._rs = rs;
        if (RM) return;
        let last = performance.now();
        const frame = t => {
            if (!active) return;
            const dt = Math.min(.05, (t - last) / 1000);
            last = t;
            drawRows(dt);
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
    }

    function stopRain() {
        cancelAnimationFrame(raf);
        if (rain) {
            removeEventListener('resize', rain._rs);
            rain.remove();
            rain = null;
            rows = [];
        }
    }

    /* окно фейкового взлома */
    function buildWin() {
        win = document.createElement('div');
        win.className = 'hm-win';
        win.setAttribute('role', 'dialog');
        win.setAttribute('aria-label', 'Hacker terminal');
        win.innerHTML =
            '<div class="hm-win-h"><span>root@zyozi:~</span><button type="button">&gt; exit</button></div>' +
            '<pre class="hm-log"></pre>' +
            '<div class="hm-grant" hidden>ACCESS GRANTED<span>welcome, Neo</span></div>' +
            '<div class="hm-msg" hidden>ты настоящий хакер. напиши мне в telegram ' +
            '<a href="https://t.me/ZY0ZIK" target="_blank" rel="noopener">@ZY0ZIK</a> ' +
            'и скажи кодовое слово «Matrix».</div>';
        document.body.appendChild(win);
        log = win.querySelector('.hm-log');
        win.querySelector('.hm-win-h button').addEventListener('click', deactivate);
    }

    function typeLine(item, done) {
        const d = document.createElement('div');
        if (item.ok) d.className = 'ok';
        if (item.code) d.className = 'code';
        log.appendChild(d);
        if (RM) {
            d.textContent = item.t;
            log.scrollTop = log.scrollHeight;
            done();
            return;
        }
        let i = 0;
        const per = over ? 3 : 1;
        const iv = setInterval(() => {
            i = Math.min(item.t.length, i + per);
            d.textContent = item.t.slice(0, i);
            if (i % 3 === 0) blip();
            log.scrollTop = log.scrollHeight;
            if (i >= item.t.length) {
                clearInterval(iv);
                done();
            }
        }, over ? 8 : 16);
        timers.push(iv);
    }

    function runSeq(i) {
        if (!active) return;
        if (i >= SEQ.length) {
            win.querySelector('.hm-grant').hidden = false;
            win.querySelector('.hm-msg').hidden = false;
            blip();
            return;
        }
        const item = SEQ[i];
        later(() => typeLine(item, () => later(() => runSeq(i + 1), over ? item.d / 2 : item.d)), 60);
    }

    function tick() {
        if (!active) return;
        const left = Math.max(0, total - (performance.now() - t0));
        timerEl.textContent = 'T-' + Math.ceil(left / 1000) + 's';
        fill.style.width = (100 * (1 - left / total)) + '%';
        if (left <= 0) {
            if (over) {
                const d = document.createElement('div');
                d.className = 'crit';
                d.textContent = '> CRITICAL: система перегрелась. cooling down...';
                log.appendChild(d);
                log.scrollTop = log.scrollHeight;
                stateEl.textContent = 'status: OVERHEAT';
                later(deactivate, 1400);
            } else deactivate();
            return;
        }
        later(tick, 200);
    }

    function start(isOver) {
        active = true;
        over = isOver;
        total = over ? TOTAL_OVER : TOTAL;
        t0 = performance.now();
        document.documentElement.classList.add('hm-on');
        document.documentElement.classList.toggle('hm-over', over);
        btn.textContent = '> exit';
        stateEl.textContent = over ? 'status: OVERDRIVE ×2' : 'status: ACTIVE';
        ensureAudio();
        if (actx && actx.state === 'suspended') actx.resume();
        flick = document.createElement('div');
        flick.className = 'hm-flick';
        document.body.appendChild(flick);
        if (!RM) {
            void flick.offsetWidth;
            flick.classList.add('go');
        }
        later(() => {
            if (flick) {
                flick.remove();
                flick = null;
            }
        }, over ? 500 : 950);
        startRain();
        buildWin();
        runSeq(0);
        tick();
        try {
            localStorage.setItem('v_god', '1');
        } catch (e) {
        }
        if (window.applyGod) window.applyGod();
        document.dispatchEvent(new CustomEvent('v:hack', {detail: {on: true, over: over}}));
    }

    function deactivate() {
        if (!active) return;
        active = false;
        clearTimers();
        stopRain();
        if (flick) {
            flick.remove();
            flick = null;
        }
        if (win) {
            win.remove();
            win = null;
            log = null;
        }
        document.documentElement.classList.remove('hm-on', 'hm-over');
        btn.textContent = '> sudo enter_matrix';
        stateEl.textContent = 'status: idle';
        timerEl.textContent = '';
        fill.style.width = '0';
        if (actx && actx.state === 'running') actx.suspend();
        document.dispatchEvent(new CustomEvent('v:hack', {detail: {on: false}}));
    }

    btn.addEventListener('click', () => {
        if (active) {
            deactivate();
            return;
        }
        const now = performance.now();
        actTimes = actTimes.filter(t => now - t < 4000);
        actTimes.push(now);
        start(actTimes.length >= 3);
        if (actTimes.length >= 3) actTimes = [];
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && active) {
            e.preventDefault();
            deactivate();
        }
    });

    stateEl.textContent = 'status: idle';
})();