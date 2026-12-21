/* ═══ noteblock.player v1.0 — Minecraft CRT Edition ═══
   9 слотов: 5 базовых + секретный (6) + 7/8/9. Треки синтезируются Web Audio. */
(function () {
    const panel = document.getElementById('nbPanel');
    if (!panel) return;
    const $id = id => document.getElementById(id);
    const grid = $id('nbGrid'), chat = $id('nbChat'), hearts = $id('nbHearts');
    const curEl = $id('nbCur'), durEl = $id('nbDur');
    const playBtn = $id('nbPlay'), playIco = $id('nbPlayIco'), playTxt = $id('nbPlayTxt');
    const prevBtn = $id('nbPrev'), nextBtn = $id('nbNext'), muteBtn = $id('nbMute');
    const volIn = $id('nbVol'), volLvl = $id('nbVolLvl');
    const stage = $id('nbStage'), notesLayer = $id('nbNotes'), block = $id('nbBlock');
    const RM = window.RM === true;

    const P = s => s.split(',').map(Number);
    const TRACKS = [
        {
            name: 'Zyozi.java',
            color: '#39d353',
            dark: '#1c7a30',
            dur: 222,
            bpm: 128,
            wave: 'square',
            cut: 2400,
            delay: 0,
            lead: P('69,0,72,0,76,0,72,0,69,0,72,0,76,0,79,0,77,0,76,0,72,0,76,0,74,0,72,0,69,0,0,0'),
            bass: P('45,0,0,0,45,0,0,0,41,0,0,0,41,0,0,0,48,0,0,0,48,0,0,0,43,0,0,0,43,0,0,0'),
            chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
            kick: [0, 8],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14]
        },
        {
            name: 'Regeneration',
            color: '#4aa3ff',
            dark: '#1d5c9e',
            dur: 178,
            bpm: 100,
            wave: 'sawtooth',
            cut: 1800,
            delay: .12,
            lead: P('62,0,65,0,69,0,65,0,62,0,65,0,70,0,69,0,67,0,65,0,62,0,65,0,60,0,62,0,0,0,0,0'),
            bass: P('38,0,0,0,38,0,0,0,34,0,0,0,34,0,0,0,41,0,0,0,41,0,0,0,36,0,0,0,36,0,0,0'),
            chords: [[50, 53, 57], [46, 50, 53], [41, 45, 48], [48, 52, 55]],
            kick: [0, 10],
            snare: [4, 12],
            hat: [2, 6, 10, 14]
        },
        {
            name: 'Coffee Break',
            color: '#a9713d',
            dark: '#5e3c1c',
            dur: 245,
            bpm: 76,
            wave: 'triangle',
            cut: 1200,
            delay: .18,
            lead: P('65,0,0,69,0,0,72,0,0,69,0,0,65,0,0,0,64,0,0,67,0,0,71,0,0,67,0,0,64,0,0,0'),
            bass: P('41,0,0,0,0,0,0,0,38,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0,36,0,0,0,0,0,0,0'),
            chords: [[53, 57, 60, 64], [50, 53, 57, 60], [43, 46, 50, 53], [48, 52, 55, 58]],
            kick: [0, 10],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14],
            soft: true
        },
        {
            name: 'Matrix Mode',
            color: '#111111',
            dark: '#000000',
            dur: 213,
            bpm: 60,
            wave: 'square',
            cut: 900,
            delay: .35,
            lead: P('0,0,64,0,0,0,0,0,0,0,67,0,0,0,0,0,0,0,63,0,0,0,0,0,0,0,60,0,0,0,0,0'),
            bass: P('33,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0,31,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0'),
            chords: [[45, 52, 57], [45, 52, 56], [43, 50, 55], [45, 52, 57]],
            kick: [0],
            snare: [],
            hat: [8],
            soft: true
        },
        {
            name: "Masachi's Theme",
            color: '#ffd83d',
            dark: '#9e8320',
            dur: 167,
            bpm: 88,
            wave: 'sine',
            cut: 3000,
            delay: .15,
            lead: P('67,0,71,0,74,0,71,0,69,0,67,0,64,0,0,0,62,0,64,0,67,0,64,0,62,0,60,0,0,0,0,0'),
            bass: P('43,0,0,0,43,0,0,0,40,0,0,0,40,0,0,0,36,0,0,0,36,0,0,0,38,0,0,0,38,0,0,0'),
            chords: [[55, 59, 62], [52, 55, 59], [48, 52, 55], [50, 54, 57]],
            kick: [0, 8],
            snare: [12],
            hat: [4, 12],
            soft: true
        },
        {
            name: 'Konami Code',
            color: '#ff6ac1',
            dark: '#9e2f74',
            dur: 72,
            bpm: 140,
            wave: 'square',
            cut: 3200,
            delay: 0,
            secret: true,
            lead: P('72,72,0,72,0,69,72,0,76,0,0,0,67,0,0,0,72,72,0,72,0,74,76,0,79,0,0,0,76,0,0,0'),
            bass: P('48,0,48,0,45,0,45,0,41,0,41,0,43,0,43,0,48,0,48,0,45,0,45,0,41,0,41,0,43,0,43,0'),
            chords: [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]],
            kick: [0, 4, 8, 12],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14]
        },
        {
            name: 'Sonechka.wav',
            color: '#c4a7e7',
            dark: '#6b4f8a',
            dur: 176,
            bpm: 102,
            wave: 'triangle',
            cut: 3200,
            delay: .25,
            lead: P('72,0,74,76,0,79,0,76,74,0,72,0,69,0,72,0,72,0,74,76,0,79,0,81,79,0,76,74,72,0,67,0'),
            bass: P('36,0,0,36,0,0,43,0,36,0,48,0,0,43,0,0,38,0,0,38,0,0,45,0,38,0,50,0,0,45,0,0'),
            chords: [[48, 52, 55, 59], [50, 54, 57, 60], [48, 52, 55, 62], [50, 54, 57, 64]],
            kick: [0, 7, 10],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14],
            soft: false
        },
        {
            name: 'Kafka Nights',
            color: '#ff9f43',
            dark: '#9e5a1c',
            dur: 189,
            bpm: 112,
            wave: 'sawtooth',
            cut: 1500,
            delay: .22,
            lead: P('69,0,0,69,0,72,0,71,0,0,69,0,67,0,0,0,69,0,0,69,0,74,0,72,0,0,71,0,67,0,0,0'),
            bass: P('45,45,0,45,45,0,45,0,41,41,0,41,41,0,41,0,43,43,0,43,43,0,43,0,40,40,0,40,40,0,40,0'),
            chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]],
            kick: [0, 4, 8, 12],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14]
        },
        {
            name: 'Deploy Friday',
            color: '#ff5470',
            dark: '#9e2438',
            dur: 141,
            bpm: 132,
            wave: 'square',
            cut: 2800,
            delay: .08,
            lead: P('64,64,0,67,0,64,0,62,64,0,67,0,71,0,69,0,64,64,0,67,0,64,0,62,60,0,62,0,64,0,0,0'),
            bass: P('40,0,40,0,40,0,40,0,36,0,36,0,36,0,36,0,43,0,43,0,43,0,43,0,38,0,38,0,38,0,38,0'),
            chords: [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],
            kick: [0, 4, 8, 12],
            snare: [4, 12],
            hat: [0, 2, 4, 6, 8, 10, 12, 14]
        }
    ];
    const SECRET = 5;
    let secretUnlocked = false, secretClicks = 0;
    try {
        secretUnlocked = localStorage.getItem('v_nb_secret') === '1';
    } catch (e) {
    }
    const avail = () => TRACKS.map((t, i) => i).filter(i => !TRACKS[i].secret || secretUnlocked);
    const locked = i => !!TRACKS[i].secret && !secretUnlocked;

    /* ── состояние ── */
    let idx = 0, playing = false, muted = false, vol = .7;
    let ctx = null, bus = null, master = null, analyser = null, delaySend = null, noiseBuf = null;
    let step = 0, nextTime = 0, startOffset = 0, schedTimer = null;
    let listened = {}, collected = false, fullDone = false, hacked = false, hackAnnounced = false;
    try {
        collected = localStorage.getItem('v_nb_collector') === '1';
    } catch (e) {
    }
    try {
        fullDone = localStorage.getItem('v_nb_full') === '1';
    } catch (e) {
    }
    const particles = [];
    const freq = new Uint8Array(128);
    const playedSec = {};

    /* ── пиксельные иконки ── */
    function discSVG(t) {
        return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges">' +
            '<circle cx="8" cy="8" r="7" fill="' + t.dark + '"/>' +
            '<circle cx="8" cy="8" r="6" fill="' + t.color + '"/>' +
            '<circle cx="8" cy="8" r="4" fill="' + t.dark + '"/>' +
            '<circle cx="8" cy="8" r="2" fill="#0a0a0a"/>' +
            '<rect x="4" y="3" width="3" height="1" fill="#ffffff" opacity=".55"/>' +
            '<rect x="9" y="11" width="3" height="1" fill="#000000" opacity=".4"/></svg>';
    }

    const ICO_REDSTONE = '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" width="14" height="14"><rect width="16" height="16" fill="#5c0f0f"/><rect x="1" y="1" width="14" height="14" fill="#a11c1c"/><rect x="1" y="1" width="14" height="3" fill="#d33"/><rect x="4" y="6" width="3" height="3" fill="#e66"/><rect x="9" y="9" width="3" height="3" fill="#7a1414"/></svg>';
    const ICO_TNT = '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" width="14" height="14"><rect width="16" height="16" fill="#3a0d0d"/><rect x="1" y="1" width="14" height="14" fill="#c33"/><rect x="1" y="6" width="14" height="5" fill="#eee"/><rect x="3" y="7" width="2" height="3" fill="#222"/><rect x="7" y="7" width="2" height="3" fill="#222"/><rect x="11" y="7" width="2" height="3" fill="#222"/></svg>';

    /* ── чат ── */
    function say(txt, cls) {
        const d = document.createElement('div');
        if (cls) d.className = cls;
        d.textContent = txt;
        chat.appendChild(d);
        while (chat.children.length > 40) chat.removeChild(chat.firstChild);
        chat.scrollTop = chat.scrollHeight;
    }

    function fmt(s) {
        s = Math.max(0, Math.floor(s));
        return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }

    /* ── слоты: фиксированные позиции 1–9, слот 6 — секретный ── */
    function renderGrid() {
        grid.innerHTML = '';
        for (let i = 0; i < 9; i++) {
            const t = TRACKS[i];
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'nb-slot' + (i === idx ? ' sel' : '');
            if (locked(i)) {
                b.innerHTML = '<span class="nb-slot-lock">?</span><span class="nb-slot-name">locked</span><span class="nb-slot-dur">' + secretClicks + '/10</span>';
                b.title = 'Секретный слот 6: кликни 10 раз по любой пластинке или по замку';
                b.addEventListener('click', () => {
                    sfx('click');
                    secretClick();
                });
            } else {
                b.innerHTML = discSVG(t) +
                    '<span class="nb-slot-name">' + t.name + '</span>' +
                    '<span class="nb-slot-dur">' + fmt(t.dur) + '</span>';
                b.title = 'Слот ' + (i + 1) + ': ' + t.name;
                b.addEventListener('click', () => {
                    sfx('click');
                    secretClick();
                    select(i, true);
                });
            }
            grid.appendChild(b);
        }
    }

    function secretClick() {
        if (secretUnlocked) return;
        secretClicks++;
        if (secretClicks >= 10) {
            unlockSecret();
            return;
        }
        say('> Secret slot: ' + secretClicks + '/10 clicks…', 'y');
        renderGrid();
    }

    /* ── сердца прогресса ── */
    (function buildHearts() {
        for (let i = 0; i < 10; i++) {
            const s = document.createElement('span');
            s.className = 'nb-h';
            s.innerHTML = '<svg class="e"><use href="#nbHeart"/></svg><svg class="f"><use href="#nbHeart"/></svg>';
            hearts.appendChild(s);
        }
    })();

    function paintHearts(frac) {
        const hs = hearts.children;
        for (let i = 0; i < 10; i++) {
            const f = Math.max(0, Math.min(1, frac * 10 - i));
            hs[i].querySelector('.f').style.clipPath = 'inset(0 ' + ((1 - f) * 100) + '% 0 0)';
        }
    }

    /* ── аудио-движок ── */
    function ensureCtx() {
        if (ctx) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
        bus = ctx.createGain();
        bus.gain.value = 1;
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = .78;
        master = ctx.createGain();
        master.gain.value = muted ? 0 : vol * .9;
        bus.connect(analyser);
        analyser.connect(master);
        master.connect(ctx.destination);
        const dl = ctx.createDelay(1);
        dl.delayTime.value = .28;
        const fb = ctx.createGain();
        fb.gain.value = .34;
        const wet = ctx.createGain();
        wet.gain.value = 0;
        delaySend = wet;
        bus.connect(wet);
        wet.connect(dl);
        dl.connect(fb);
        fb.connect(dl);
        dl.connect(master);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        schedTimer = setInterval(schedule, 25);
    }

    const hz = m => 440 * Math.pow(2, (m - 69) / 12);

    function voice(t, midi, when, dur, type, gain, cut) {
        const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = type;
        o.frequency.value = hz(midi);
        f.type = 'lowpass';
        f.frequency.value = cut;
        f.Q.value = .8;
        g.gain.setValueAtTime(0, when);
        g.gain.linearRampToValueAtTime(gain, when + .012);
        g.gain.exponentialRampToValueAtTime(.0008, when + dur);
        o.connect(f);
        f.connect(g);
        g.connect(bus);
        o.start(when);
        o.stop(when + dur + .05);
    }

    function drum(kind, when, soft) {
        const g = ctx.createGain();
        g.connect(bus);
        if (kind === 'kick') {
            const o = ctx.createOscillator();
            o.type = 'sine';
            o.frequency.setValueAtTime(150, when);
            o.frequency.exponentialRampToValueAtTime(42, when + .12);
            g.gain.setValueAtTime(soft ? .3 : .5, when);
            g.gain.exponentialRampToValueAtTime(.001, when + .14);
            o.connect(g);
            o.start(when);
            o.stop(when + .16);
        } else {
            const s = ctx.createBufferSource();
            s.buffer = noiseBuf;
            const f = ctx.createBiquadFilter();
            f.type = kind === 'snare' ? 'bandpass' : 'highpass';
            f.frequency.value = kind === 'snare' ? 1800 : 6500;
            g.gain.setValueAtTime(kind === 'snare' ? (soft ? .14 : .24) : (soft ? .06 : .11), when);
            g.gain.exponentialRampToValueAtTime(.001, when + (kind === 'snare' ? .13 : .045));
            s.connect(f);
            f.connect(g);
            s.start(when);
            s.stop(when + .16);
        }
    }

    function schedule() {
        if (!ctx || !playing || ctx.state !== 'running') return;
        const t = TRACKS[idx];
        const stepDur = 60 / t.bpm / 4;
        while (nextTime < ctx.currentTime + .12) {
            const s32 = step % 32, s16 = step % 16, bar = Math.floor(step / 16) % 4;
            const L = t.lead[s32];
            if (L) voice(t, L, nextTime, stepDur * 1.9, t.wave, .16, t.cut);
            const B = t.bass[s32];
            if (B) voice(t, B, nextTime, stepDur * 3.4, 'triangle', .2, 700);
            if (s16 === 0) t.chords[bar].forEach((n, k) => voice(t, n, nextTime, stepDur * 15, 'sine', .045, 1400 + k * 60));
            if (t.kick.includes(s16)) drum('kick', nextTime, t.soft);
            if (t.snare.includes(s16)) drum('snare', nextTime, t.soft);
            if (t.hat.includes(s16)) drum('hat', nextTime, t.soft);
            nextTime += stepDur;
            step++;
        }
    }

    function elapsed() {
        return ctx ? Math.max(0, ctx.currentTime - startOffset) : 0;
    }

    /* ── UI-звуки в стиле Minecraft ── */
    function sfx(kind) {
        if (!ctx) return;
        const t0 = ctx.currentTime;
        if (kind === 'click') {
            const s = ctx.createBufferSource();
            s.buffer = noiseBuf;
            const f = ctx.createBiquadFilter();
            f.type = 'bandpass';
            f.frequency.value = 2200;
            f.Q.value = 2;
            const g = ctx.createGain();
            g.gain.setValueAtTime(.22, t0);
            g.gain.exponentialRampToValueAtTime(.001, t0 + .06);
            s.connect(f);
            f.connect(g);
            g.connect(bus);
            s.start(t0);
            s.stop(t0 + .08);
        } else if (kind === 'pickup') {
            voice(null, 88, t0, .09, 'square', .12, 4000);
            voice(null, 93, t0 + .07, .1, 'square', .12, 4000);
        } else if (kind === 'level') {
            [72, 76, 79, 84].forEach((n, i) => voice(null, n, t0 + i * .09, .22, 'triangle', .14, 5000));
        }
    }

    /* ── управление ── */
    function setPlayUI() {
        playIco.innerHTML = playing ? ICO_TNT : ICO_REDSTONE;
        playTxt.textContent = playing ? 'PAUSE' : 'PLAY';
        playBtn.title = playing ? 'Пауза (Space)' : 'Играть (Space)';
    }

    function select(i, autoplay) {
        if (i < 0 || i > 8) return;
        if (locked(i)) {
            say('> Slot 6 is locked. Click a disc 10 times (' + secretClicks + '/10).', 'y');
            return;
        }
        const changed = i !== idx;
        idx = i;
        renderGrid();
        durEl.textContent = fmt(TRACKS[i].dur);
        if (changed || !playing) {
            step = 0;
            if (ctx) {
                nextTime = ctx.currentTime + .06;
                startOffset = ctx.currentTime;
            }
            if (delaySend) delaySend.gain.value = TRACKS[i].delay;
            say('> Switched to slot ' + (i + 1) + ': ' + TRACKS[i].name, 'g');
        }
        if (autoplay && !playing) play();
        paintHearts(0);
        curEl.textContent = '0:00';
        checkHack();
    }

    function play() {
        ensureCtx();
        if (ctx.state === 'suspended') ctx.resume();
        if (!playing) {
            playing = true;
            if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + .06;
            const t = TRACKS[idx];
            say('> Note Block activated. Playing: ' + t.name, 'g');
            say('[♪] Now playing: ' + t.name, 'w');
            say('[♪] Artist: Володя & AI', 'w');
            say('[♪] Duration: ' + fmt(t.dur), 'w');
            sfx('pickup');
        }
        setPlayUI();
    }

    function pause() {
        if (!playing) return;
        playing = false;
        if (ctx) ctx.suspend();
        say('> Note Block paused. Press [Space] to resume.', 'y');
        sfx('click');
        setPlayUI();
    }

    function toggle() {
        playing ? pause() : play();
    }

    function stepAvail(dir) {
        const a = avail();
        const pos = a.indexOf(idx);
        return a[(pos + dir + a.length) % a.length];
    }

    function next(auto) {
        const n = stepAvail(1);
        if (auto) say('> Track finished. Next: ' + TRACKS[n].name, 'g');
        select(n, true);
        if (auto && !playing) play();
    }

    function prev() {
        select(stepAvail(-1), true);
    }

    function setVol(v) {
        vol = v / 100;
        volIn.style.setProperty('--val', v + '%');
        volLvl.textContent = v;
        if (master && !muted) master.gain.value = vol * .9;
    }

    function setMute(m) {
        muted = m;
        muteBtn.classList.toggle('muted', m);
        muteBtn.textContent = m ? 'MUTE' : 'SND';
        if (master) master.gain.value = m ? 0 : vol * .9;
        say(m ? '> Note Block muted. [M] to unmute.' : '> Sound restored.', 'y');
    }

    playBtn.addEventListener('click', toggle);
    nextBtn.addEventListener('click', () => {
        sfx('click');
        next(false);
    });
    prevBtn.addEventListener('click', () => {
        sfx('click');
        prev();
    });
    muteBtn.addEventListener('click', () => {
        sfx('click');
        setMute(!muted);
    });
    volIn.addEventListener('input', () => setVol(+volIn.value));

    /* ── пасхалки и достижения ── */
    function adv(title, name, color) {
        const a = document.createElement('div');
        a.className = 'nb-adv';
        a.innerHTML = '<div class="nb-adv-t">' + title + '</div><div class="nb-adv-b">' +
            discSVG({color: color, dark: '#222'}) + '<span>' + name + '</span></div>';
        document.body.appendChild(a);
        requestAnimationFrame(() => a.classList.add('on'));
        if (ctx) sfx('level');
        setTimeout(() => {
            a.classList.remove('on');
            setTimeout(() => a.remove(), 600);
        }, 4600);
    }

    function unlockSecret() {
        secretUnlocked = true;
        try {
            localStorage.setItem('v_nb_secret', '1');
        } catch (e) {
        }
        say('> Secret disc unlocked: Konami Code!', 'y');
        adv('Advancement Made!', 'Secret Disc: Konami Code', '#ff6ac1');
        select(SECRET, true);
    }

    function markListened(i) {
        if (listened[i]) return;
        listened[i] = true;
        if (!collected && [0, 1, 2, 3, 4].every(k => listened[k])) {
            collected = true;
            try {
                localStorage.setItem('v_nb_collector', '1');
            } catch (e) {
            }
            say('> Achievement: Music Disc Collector!', 'y');
            adv('Advancement Made!', 'Music Disc Collector', '#39d353');
        }
        if (!fullDone && TRACKS.every((t, k) => listened[k])) {
            fullDone = true;
            try {
                localStorage.setItem('v_nb_full', '1');
            } catch (e) {
            }
            say('> Achievement: Full Inventory 9/9!', 'y');
            adv('Advancement Made!', 'Full Inventory: 9/9 discs', '#ff9f43');
        }
    }

    function checkHack() {
        const god = (() => {
            try {
                return localStorage.getItem('v_god') === '1';
            } catch (e) {
                return false;
            }
        })();
        const on = god && TRACKS[idx].name === 'Matrix Mode';
        if (on !== hacked) {
            hacked = on;
            panel.classList.toggle('nb-hacked', on);
            if (on && !hackAnnounced) {
                hackAnnounced = true;
                say('> Hacker Mode detected. Note Block overclocked.', 'g');
            }
            if (!on) hackAnnounced = false;
        }
    }

    setInterval(checkHack, 1500);

    /* ── хоткеи (capture: не конфликтуют с навигацией 1–6 и змейкой) ── */
    document.addEventListener('keydown', e => {
        const tag = e.target.tagName;
        if (tag === 'INPUT' && e.target !== volIn) return;
        if (tag === 'TEXTAREA' || tag === 'SELECT') return;
        const gated = panel.matches(':hover') || panel.contains(document.activeElement);
        if (!gated) return;
        const snakeRun = (() => {
            const ov = document.getElementById('snakeOverlay'), pb = document.getElementById('snakePauseBox');
            return ov && (ov.classList.contains('hidden') || (pb && !pb.hidden));
        })();
        if (e.key === ' ' || e.code === 'Space') {
            if (snakeRun) return;
            e.preventDefault();
            e.stopPropagation();
            toggle();
            return;
        }
        if (e.key === 'm' || e.key === 'M' || e.key === 'ь' || e.key === 'Ь') {
            e.preventDefault();
            e.stopPropagation();
            setMute(!muted);
            return;
        }
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= 9) {
            e.preventDefault();
            e.stopPropagation();
            sfx('click');
            select(n - 1, true);
        }
    }, true);

    /* ── визуализация: пульс блока + пиксельные ноты ── */
    const GLYPHS = ['♪', '♫', '♩', '♬'];

    function spawnNote(speed) {
        if (particles.length > 26) return;
        const el = document.createElement('span');
        el.className = 'nb-note';
        el.textContent = GLYPHS[Math.random() * GLYPHS.length | 0];
        el.style.fontSize = (11 + Math.random() * 10) + 'px';
        const w = stage.clientWidth;
        const p = {
            el,
            x: w / 2 + (Math.random() * 60 - 30),
            y: 60,
            vx: (Math.random() * 30 - 15) * speed,
            vy: -(26 + Math.random() * 30) * speed,
            life: 0,
            max: 1.5 + Math.random() * .8
        };
        notesLayer.appendChild(el);
        particles.push(p);
    }

    let lastT = performance.now(), uiAcc = 0;

    function loop(now) {
        const dt = Math.min(.05, (now - lastT) / 1000);
        lastT = now;
        let bass = 0, mid = 0;
        if (analyser && playing) {
            analyser.getByteFrequencyData(freq);
            for (let i = 1; i < 7; i++) bass += freq[i];
            bass /= 6 * 255;
            for (let i = 8; i < 40; i++) mid += freq[i];
            mid /= 32 * 255;
        }
        if (!RM) {
            const s = 1 + bass * .28;
            block.style.transform = 'scale(' + s.toFixed(3) + ')';
            const speed = hacked ? 1.9 : 1;
            if (playing && Math.random() < (.05 + mid * .3) * speed) spawnNote(speed);
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life += dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                const a = Math.max(0, 1 - p.life / p.max);
                p.el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)';
                p.el.style.opacity = a.toFixed(2);
                if (p.life >= p.max) {
                    p.el.remove();
                    particles.splice(i, 1);
                }
            }
        }
        uiAcc += dt;
        if (uiAcc > .18) {
            uiAcc = 0;
            const t = TRACKS[idx];
            const el = elapsed();
            if (playing) {
                playedSec[idx] = (playedSec[idx] || 0) + dt;
                if (playedSec[idx] >= 20) markListened(idx);
                curEl.textContent = fmt(el);
                paintHearts(Math.min(1, el / t.dur));
                if (el >= t.dur) {
                    markListened(idx);
                    next(true);
                }
            }
        }
        requestAnimationFrame(loop);
    }

    /* ── старт ── */
    renderGrid();
    setPlayUI();
    setVol(70);
    durEl.textContent = fmt(TRACKS[0].dur);
    paintHearts(0);
    say('> noteblock.player v1.0 initialized.', 'g');
    say('[♪] 9 slots: discs 1–5, 7–9 ready. Slot 6 locked.', 'w');
    say('[♪] Unlock slot 6: click any disc 10 times.', 'y');
    if (secretUnlocked) say('> Secret disc in inventory: Konami Code.', 'y');
    requestAnimationFrame(loop);
})();