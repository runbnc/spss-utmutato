# Copies the notes from the Obsidian vault (..\SPSS_Magyar) into content\,
# leaving out Archív, Claude outputs, Sablonok, 90 Később, .obsidian, CLAUDE.md and review files.
# Run it with "Tartalom frissitese.bat" (double-click), then commit and push in GitHub Desktop.
$ErrorActionPreference = 'Stop'
$site    = $PSScriptRoot
$vault   = Join-Path (Split-Path $site -Parent) 'SPSS_Magyar'
$content = Join-Path $site 'content'

robocopy $vault $content /MIR /XD .obsidian "Arch*" "Claude outputs" Sablonok "90 *" /XF CLAUDE.md "*review*" "*.tgz" /NFL /NDL /NJH /NP
if ($LASTEXITCODE -ge 8) { throw "Copying failed (robocopy code $LASTEXITCODE)." }

# The home note becomes the start page of the website (only in the website copy, not in the vault).
$kezdolap = Get-ChildItem -LiteralPath $content -Filter '00 Kezd*.md' | Select-Object -First 1
$text = [IO.File]::ReadAllText($kezdolap.FullName)
if ($text -notmatch '(?m)^permalink:') {
    if ($text.StartsWith('---')) { $text = $text -replace '^---\r?\n', "---`npermalink: index`n" }
    else { $text = "---`npermalink: index`n---`n" + $text }
    [IO.File]::WriteAllText($kezdolap.FullName, $text, (New-Object System.Text.UTF8Encoding $false))
}
Write-Host ''
Write-Host 'Done: content\ now matches the vault. Next: commit and push in GitHub Desktop.' -ForegroundColor Green
