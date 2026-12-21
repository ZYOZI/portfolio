/* ═══ snake.exe — CRT-змейка: WASD/ЦФЫВ, Java-исключения, рекорд в localStorage ═══ */
(function () {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const screen = document.getElementById('snakeScreen');
    const overlay = document.getElementById('snakeOverlay');
    const startBox = document.getElementById('snakeStartBox');
    const overBox = document.getElementById('snakeOverBox');
    const pauseBox = document.getElementById('snakePauseBox');
    const traceEl = document.getElementById('snakeTrace');
    const overScoreEl = document.getElementById('snakeOverScore');
    const scoreEl = document.getElementById('snakeScore');
    const bestEl = document.getElementById('snakeBest');
    const startBtn = document.getElementById('snakeStartBtn');
    const restartBtn = document.getElementById('snakeRestartBtn');

    const COLS = 20, ROWS = 20;
    const CELL = canvas.width / COLS;
    const FOOD = ['☕', '🐛'];

    let snake, dir, next, food, score, best, timer, speed, state; // idle | run | pause | dead
    try {
        best = +localStorage.getItem('v_snake_best') || 0;
    } catch (e) {
        best = 0;
    }

    function hud() {
        scoreEl.textContent = 'score: ' + score + ' | bugs_fixed: ' + score;
        bestEl.textContent = 'best_score: ' + best;
    }

    function placeFood() {
        do {
            food = {
                x: Math.floor(Math.random() * COLS),
                y: Math.floor(Math.random() * ROWS),
                e: FOOD[Math.random() < .5 ? 0 : 1]
            };
        } while (snake.some(s => s.x === food.x && s.y === food.y));
    }

    function reset() {
        const cx = Math.floor(COLS / 2), cy = Math.floor(ROWS / 2);
        snake = [{x: cx, y: cy}, {x: cx - 1, y: cy}, {x: cx - 2, y: cy}];
        dir = {x: 1, y: 0};
        next = {x: 1, y: 0};
        score = 0;
        speed = 110;
        state = 'idle';
        placeFood();
        hud();
        draw(false);
    }

    function start() {
        reset();
        state = 'run';
        overlay.classList.add('hidden');
        loop();
    }

    function loop() {
        clearInterval(timer);
        timer = setInterval(tick, speed);
    }

    function tick() {
        if (state !== 'run') return;
        dir = next;
        const h = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
        if (h.x < 0 || h.x >= COLS || h.y < 0 || h.y >= ROWS) return die('wall');
        if (snake.some(s => s.x === h.x && s.y === h.y)) return die('self');
        snake.unshift(h);
        if (h.x === food.x && h.y === food.y) {
            score++;
            if (score > best) {
                best = score;
                try {
                    localStorage.setItem('v_snake_best', String(best));
                } catch (e) {
                }
            }
            hud();
            if (score % 10 === 0) glitch();
            if (speed > 70) {
                speed -= 4;
                loop();
            }
            placeFood();
        } else {
            snake.pop();
        }
        draw(false);
    }

    function trace(kind) {
        const h = snake[0];
        if (kind === 'wall') {
            return 'Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ' + h.x + ' out of bounds for length ' + COLS +
                '\n\tat Snake.move(Snake.java:42)' +
                '\n\tat Snake.tick(Snake.java:31)' +
                '\n\tat GameLoop.run(GameLoop.java:15)';
        }
        if (snake.length > 15) {
            return 'Exception in thread "main" java.lang.OutOfMemoryError: Java heap space' +
                '\n\tat Snake.grow(Snake.java:67)' +
                '\n\tat Snake.eat(Snake.java:54)' +
                '\n\tat Snake.tick(Snake.java:31)';
        }
        if (snake.length > 8) {
            return 'Exception in thread "main" java.lang.StackOverflowError' +
                '\n\tat Snake.move(Snake.java:42)' +
                '\n\tat Snake.move(Snake.java:42)' +
                '\n\tat Snake.move(Snake.java:42)' +
                '\n\tat Snake.tick(Snake.java:31)';
        }
        return 'Exception in thread "main" java.lang.NullPointerException' +
            '\n\tat Snake.move(Snake.java:42)' +
            '\n\tat Snake.tick(Snake.java:31)' +
            '\n\tat GameLoop.run(GameLoop.java:15)';
    }

    function die(kind) {
        state = 'dead';
        clearInterval(timer);
        draw(true);
        traceEl.textContent = trace(kind);
        overScoreEl.textContent = 'score: ' + score + ' | bugs_fixed: ' + score +
            ' · best_score: ' + best + (score > 0 && score === best ? '  // NEW RECORD!' : '');
        startBox.hidden = true;
        pauseBox.hidden = true;
        overBox.hidden = false;
        overlay.classList.remove('hidden');
    }

    function glitch() {
        screen.classList.remove('glitch');
        void screen.offsetWidth;
        screen.classList.add('glitch');
        setTimeout(() => screen.classList.remove('glitch'), 500);
    }

    function setPause(p) {
        if (state === 'run' && p) {
            state = 'pause';
            clearInterval(timer);
            startBox.hidden = true;
            overBox.hidden = true;
            pauseBox.hidden = false;
            overlay.classList.remove('hidden');
        } else if (state === 'pause' && !p) {
            state = 'run';
            pauseBox.hidden = true;
            overlay.classList.add('hidden');
            loop();
        }
    }

    function draw(dead) {
        ctx.fillStyle = '#020a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(94,234,212,.06)';
        ctx.lineWidth = 1;
        for (let i = 1; i < COLS; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL + .5, 0);
            ctx.lineTo(i * CELL + .5, canvas.height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * CELL + .5);
            ctx.lineTo(canvas.width, i * CELL + .5);
            ctx.stroke();
        }
        ctx.save();
        ctx.font = Math.floor(CELL * .82) + 'px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(242,182,60,.8)';
        ctx.shadowBlur = 8;
        ctx.fillText(food.e, food.x * CELL + CELL / 2, food.y * CELL + CELL / 2 + 1);
        ctx.restore();
        for (let i = snake.length - 1; i >= 0; i--) {
            const s = snake[i], head = i === 0;
            ctx.save();
            ctx.shadowColor = dead ? 'rgba(255,84,112,.7)' : (head ? 'rgba(141,255,158,.8)' : 'rgba(94,234,212,.5)');
            ctx.shadowBlur = head ? 10 : 6;
            ctx.fillStyle = dead ? '#ff5470' : (head ? '#8dff9e' : '#5eead4');
            const pad = head ? 1 : 2;
            ctx.fillRect(s.x * CELL + pad, s.y * CELL + pad, CELL - pad * 2, CELL - pad * 2);
            ctx.restore();
        }
        if (!dead) {
            const h = snake[0], ex = h.x * CELL, ey = h.y * CELL;
            const o = CELL * .28, c = CELL * .5, e = CELL * .14;
            let p1, p2;
            if (dir.x === 1) {
                p1 = [ex + c + o * .4, ey + o];
                p2 = [ex + c + o * .4, ey + CELL - o];
            } else if (dir.x === -1) {
                p1 = [ex + c - o * .4, ey + o];
                p2 = [ex + c - o * .4, ey + CELL - o];
            } else if (dir.y === 1) {
                p1 = [ex + o, ey + c + o * .4];
                p2 = [ex + CELL - o, ey + c + o * .4];
            } else {
                p1 = [ex + o, ey + c - o * .4];
                p2 = [ex + CELL - o, ey + c - o * .4];
            }
            ctx.fillStyle = '#020a0a';
            ctx.fillRect(p1[0] - e / 2, p1[1] - e / 2, e, e);
            ctx.fillRect(p2[0] - e / 2, p2[1] - e / 2, e, e);
        }
    }

    const KEYS = {
        w: [0, -1], W: [0, -1], ц: [0, -1], Ц: [0, -1],
        s: [0, 1], S: [0, 1], ы: [0, 1], Ы: [0, 1],
        a: [-1, 0], A: [-1, 0], ф: [-1, 0], Ф: [-1, 0],
        d: [1, 0], D: [1, 0], в: [1, 0], В: [1, 0]
    };

    document.addEventListener('keydown', e => {
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        const playing = state === 'run' || state === 'pause';
        if (!playing && state !== 'dead') return;
        if (e.key === ' ' || e.code === 'Space') {
            if (!playing) return;
            e.preventDefault();
            setPause(state === 'run');
            return;
        }
        if (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') {
            e.preventDefault();
            start();
            return;
        }
        if (!playing) return;
        const k = KEYS[e.key];
        if (!k) return;
        e.preventDefault();
        const nd = {x: k[0], y: k[1]};
        if (nd.x === -dir.x && nd.y === -dir.y) return; // разворот на 180° запрещён
        next = nd;
    });

    startBtn.addEventListener('click', start);
    restartBtn.addEventListener('click', start);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && state === 'run') setPause(true);
    });

    reset();
})();