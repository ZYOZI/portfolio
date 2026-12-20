/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ skills: дерево + сортировка + фильтр ═══ */
const skillState = {lvl: 'all', q: '', sort: 'default'};
let treeTimers = [];

function clearTreeJobs() {
    treeTimers.forEach(clearTimeout);
    treeTimers = [];
    barJobs.forEach(clearInterval);
    barJobs.clear();
}

(function initChipCounts() {
    const counts = {all: CONTENT.skillOrder.length, advanced: 0, mid: 0, basic: 0};
    CONTENT.skillOrder.forEach(id => counts[CONTENT.skills[id].level]++);
    document.querySelectorAll('#lvlChips [data-count]').forEach(sp => sp.textContent = counts[sp.dataset.count]);
    $('foundCount').textContent = '// найдено: ' + counts.all + ' / ' + counts.all;
})();

function renderTree() {
    clearTreeJobs();
    const q = skillState.q.trim().toLowerCase();
    const ids = CONTENT.skillOrder.filter(id => {
        const s = CONTENT.skills[id];
        return (skillState.lvl === 'all' || s.level === skillState.lvl) &&
            (!q || s.label.toLowerCase().includes(q));
    });
    const sorter = {
        'pct-desc': (a, b) => CONTENT.skills[b].pct - CONTENT.skills[a].pct,
        'pct-asc': (a, b) => CONTENT.skills[a].pct - CONTENT.skills[b].pct,
        'name': (a, b) => CONTENT.skills[a].label.localeCompare(CONTENT.skills[b].label, 'ru')
    }[skillState.sort];
    $('foundCount').textContent = '// найдено: ' + ids.length + ' / ' + CONTENT.skillOrder.length;
    $('cmdEcho').textContent = '--sort=' + skillState.sort + ' --level=' + skillState.lvl + (q ? ' --grep="' + q + '"' : '');
    const tree = $('tree'), empty = $('treeEmpty');
    if (!ids.length) {
        tree.hidden = true;
        empty.hidden = false;
        return;
    }
    tree.hidden = false;
    empty.hidden = true;
    const groups = ['advanced', 'mid', 'basic']
        .map(lv => ({lv, items: ids.filter(id => CONTENT.skills[id].level === lv)}))
        .filter(g => g.items.length);
    if (sorter) groups.forEach(g => g.items.sort(sorter));
    const width = Math.max(...ids.map(id => CONTENT.skills[id].label.length));
    let html = '<span class="cm">~/skills $</span> tree --levels\n.\n';
    groups.forEach((g, gi) => {
        const lastG = gi === groups.length - 1;
        const L = LEVELS[g.lv];
        html += '<span class="cm">' + (lastG ? '└── ' : '├── ') + '</span>' +
            '<span class="lv-head" style="color:' + L.color + '">' + L.dir + '</span>' +
            ' <span class="cm">// ' + L.ru + ' · ' + g.items.length + '</span>\n';
        g.items.forEach((id, si) => {
            const s = CONTENT.skills[id];
            const lastS = si === g.items.length - 1;
            const pre = (lastG ? '    ' : '│   ') + (lastS ? '└── ' : '├── ');
            html += '<span class="cm">' + pre + '</span>' + s.label.padEnd(width) +
                '  <span class="tbar lv-' + g.lv + '" data-pct="' + s.pct + '">░░░░░░░░░░░░░░░░░░░░</span>' +
                ' <span class="pct">' + s.pct + '%</span>\n';
        });
    });
    tree.innerHTML = html;
    tree.querySelectorAll('.tbar').forEach((b, i) => {
        treeTimers.push(setTimeout(() => animateBar(b, +b.dataset.pct), Math.min(i * 35, 900)));
    });
}

$('lvlChips').addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    skillState.lvl = c.dataset.lvl;
    document.querySelectorAll('#lvlChips .chip').forEach(x => x.classList.toggle('active', x === c));
    renderTree();
});
let searchT;
$('skillSearch').addEventListener('input', e => {
    clearTimeout(searchT);
    searchT = setTimeout(() => {
        skillState.q = e.target.value;
        renderTree();
    }, 120);
});
$('sortSel').addEventListener('change', e => {
    skillState.sort = e.target.value;
    renderTree();
});
$('resetFilters').addEventListener('click', () => {
    skillState.lvl = 'all';
    skillState.q = '';
    skillState.sort = 'default';
    $('skillSearch').value = '';
    $('sortSel').value = 'default';
    document.querySelectorAll('#lvlChips .chip').forEach(x => x.classList.toggle('active', x.dataset.lvl === 'all'));
    renderTree();
});
renderTree();