/* ═══ contacts ═══ */
(function renderContacts() {
    const c = CONTENT.contacts;
    const rows = [
        {k: 'telegram', v: c.telegram, href: 'https://t.me/' + c.telegram.replace('@', ''), open: '[open]'},
        {k: 'email', v: c.email, href: 'mailto:' + c.email, open: '[write]'},
        {k: 'github', v: c.github, href: 'https://' + c.github, open: '[open]'}
    ];
    $('contactRows').innerHTML = rows.map(r =>
        '<div class="crow"><span class="ck">' + r.k + '</span><span class="cv">' + r.v + '</span><span class="ca"><a class="lnk teal" href="' + r.href + '" target="_blank" rel="noopener">' + r.open + '</a><button class="lnk muted" data-copy="' + r.v + '">[copy]</button></span></div>'
    ).join('');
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