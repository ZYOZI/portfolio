/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
/* ═══ contacts: каналы, условия работы, форма ═══ */
(function () {
    const c = CONTENT.contacts;
    const rows = [];
    if (c.telegram) rows.push({
        k: 'telegram',
        v: c.telegram,
        href: 'https://t.me/' + c.telegram.replace('@', ''),
        open: '[open]'
    });
    if (c.email) rows.push({k: 'email', v: c.email, href: 'mailto:' + c.email, open: '[write]'});
    if (c.phone) rows.push({
        k: 'phone', v: c.phone, href: 'tel:' + c.phone.replace(/[^\d+]/g, ''), open: '[call]'
    });
    if (c.github) rows.push({k: 'github', v: c.github, href: 'https://' + c.github, open: '[open]'});
    if (c.vk) rows.push({k: 'vk', v: c.vk, href: 'https://' + c.vk, open: '[open]'});
    if (c.discord) rows.push({k: 'discord', v: c.discord, href: c.discordUrl || '', open: ''});

    $('contactRows').innerHTML = rows.map(r => {
        const value = r.href
            ? '<a class="cv" href="' + r.href + '" target="_blank" rel="noopener">' + r.v + '</a>'
            : '<span class="cv cv-copy" data-copy="' + r.v + '" title="клик — скопировать">' + r.v + '</span>';
        return '<div class="crow"><span class="ck">' + r.k + '</span>' + value +
            '<span class="ca">' +
            (r.href ? '<a class="lnk teal" href="' + r.href + '" target="_blank" rel="noopener">' + r.open + '</a>' : '') +
            '<button class="lnk muted" data-copy="' + r.v + '">[copy]</button></span></div>';
    }).join('');

    const n = rows.length;
    const word = n % 10 === 1 && n % 100 !== 11 ? 'канал' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'канала' : 'каналов');
    $('chCount').textContent = n + ' ' + word + ' на связи:';

    $('jobRows').innerHTML =
        '<div class="crow"><span class="ck">локация</span><span class="cv">' + CONTENT.job.location + '</span></div>' +
        '<div class="crow"><span class="ck">формат</span><span class="cv">' + CONTENT.job.format + '</span></div>' +
        '<div class="crow"><span class="ck">статус</span><span class="cv st-green">' +
        (CONTENT.job.open ? '● открыт к предложениям' : '○ не ищу работу') + '</span></div>';
})();

$('sendForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('fName').value.trim(), msg = $('fMsg').value.trim();
    if (!msg) {
        toast('[err] сообщение пустое', 'err');
        return;
    }
    location.href = 'mailto:' + CONTENT.contacts.email +
        '?subject=' + encodeURIComponent('С портфолио — от ' + (name || 'анонима')) +
        '&body=' + encodeURIComponent(msg + '\n\n— ' + (name || 'аноним'));
    toast('[ok] открываю почту…');
});