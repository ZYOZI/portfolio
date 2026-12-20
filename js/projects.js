/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ projects ═══ */
(function renderProjects() {
    const ST = {
        production: ['●', 'production', 'st-green'],
        wip: ['○', 'wip', 'st-gold'],
        pet: ['◐', 'pet', 'st-teal']
    };
    $('projGrid').innerHTML = CONTENT.projects.map(p => {
        const st = ST[p.status] || ['●', p.status, 'st-green'];
        const link = (url, cls, label) => url === '#'
            ? '<button class="lnk ' + cls + '" data-todo>' + label + '</button>'
            : '<a class="lnk ' + cls + '" href="' + url + '" target="_blank" rel="noopener">' + label + '</a>';
        return '<article class="proj reveal"><div class="proj-head"><span class="dots"><i class="d r"></i><i class="d y"></i><i class="d g"></i></span><span class="path">~/projects/' + p.name + '</span></div><div class="proj-body"><div class="status ' + st[2] + '">' + st[0] + ' ' + st[1] + '</div><p class="pdesc">' + p.desc + '</p><div class="stack">' + p.stack.map(s => '<span class="tag">' + s + '</span>').join('') + '</div></div><div class="proj-foot">' + link(p.code, 'teal', '[--code]') + link(p.demo, 'gold', '[--demo]') + '<button class="lnk muted" data-clone="' + p.repo + '">[clone]</button></div></article>';
    }).join('');
    document.querySelectorAll('#projGrid .reveal').forEach(el => revIO.observe(el));
})();