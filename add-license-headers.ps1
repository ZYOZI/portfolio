$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding $false

$jsCssHeader = @"
/*
 * Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
 * View-only for evaluation (including hiring). No reuse, modification,
 * redistribution or commercial use without prior written permission.
 * See LICENSE in the repository root. Contact: vovcan283@gmail.com
 */
"@

$htmlHeader = @"
<!--
  Copyright (c) 2026 Vladimir Zolotov. All rights reserved.
  View-only for evaluation. No reuse without written permission. See LICENSE.
-->
"@

# модуль переходов остаётся нетронутым, как договаривались
$exclude = @('js\page-transitions.js', 'css\page-transitions.css')

function Has-Header($text) { return $text -match 'Copyright \(c\) 2026 Vladimir Zolotov' }

Get-ChildItem -Path . -Recurse -File -Include *.js,*.css | ForEach-Object {
    $rel = $_.FullName.Substring((Get-Location).Path.Length + 1)
    if ($exclude -contains $rel) { return }
    if ($_.FullName -match '\\\.idea\\') { return }
    $text = [System.IO.File]::ReadAllText($_.FullName, $utf8NoBom)
    if (Has-Header $text) { return }
    [System.IO.File]::WriteAllText($_.FullName, ($jsCssHeader + "`n" + $text), $utf8NoBom)
    Write-Host "header -> $rel"
}

Get-ChildItem -Path . -Recurse -File -Include *.html | ForEach-Object {
    $rel = $_.FullName.Substring((Get-Location).Path.Length + 1)
    if ($_.FullName -match '\\\.idea\\') { return }
    $text = [System.IO.File]::ReadAllText($_.FullName, $utf8NoBom)
    if (Has-Header $text) { return }
    $idx = $text.IndexOf("`n")
    if ($idx -lt 0) { return }
    $new = $text.Substring(0, $idx + 1) + $htmlHeader + "`n" + $text.Substring($idx + 1)
    [System.IO.File]::WriteAllText($_.FullName, $new, $utf8NoBom)
    Write-Host "header -> $rel"
}

Write-Host 'done'