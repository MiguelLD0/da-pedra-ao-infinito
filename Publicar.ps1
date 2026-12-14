[CmdletBinding()]
param([switch]$Enviar)
$ErrorActionPreference = 'Stop'
$repo = $PSScriptRoot
$pack = Join-Path $repo 'docs\pack'
$cli = Join-Path (Split-Path -Parent $repo) 'packwiz.exe'
if (!(Test-Path -LiteralPath $cli)) { $cli = (Get-Command packwiz.exe -ErrorAction Stop).Source }
function Invoke-PackGit {
    param([string[]]$Comando)
    & git -C $repo @Comando
    if ($LASTEXITCODE -ne 0) { throw "Falha do Git em $($Comando[0])." }
}
if ((Invoke-PackGit -Comando @('branch','--show-current')) -ne 'main') { throw 'Use a branch main.' }
if ((Invoke-PackGit -Comando @('remote','get-url','origin')) -ne 'https://github.com/MiguelLD0/da-pedra-ao-infinito.git') { throw 'Confira o repositorio de destino.' }
if (Invoke-PackGit -Comando @('diff','--cached','--name-only')) { throw 'Ha arquivos preparados no Git. Confira antes de publicar.' }
$manifest = Get-Content -LiteralPath (Join-Path $pack 'pack.toml') -Raw -Encoding UTF8
if ($manifest -notmatch '(?m)^version\s*=\s*"([0-9]+\.[0-9]+\.[0-9]+(?:[-+][\w.-]+)?)"') { throw 'Use uma versao como 1.0.1 em pack.toml.' }
$versao = $Matches[1]
$origem = (Invoke-PackGit -Comando @('show','HEAD:docs/pack/pack.toml')) -join [char]10
if ($Enviar -and $origem -match ('(?m)^version\s*=\s*"' + [regex]::Escape($versao) + '"')) { throw 'Mude a versao em docs\pack\pack.toml antes de publicar.' }
$arquivos = Get-ChildItem -LiteralPath $pack -Force -Recurse -File
foreach ($f in $arquivos) {
    $item = $f.FullName.Substring($pack.Length + 1).Replace('\','/')
    if ($item -notmatch '^(pack\.toml|index\.toml|\.packwizignore|mods/[\w.+-]+\.pw\.toml|(config|kubejs|defaultconfigs|resourcepacks|shaderpacks)/.+)$' -or
        $item -match '(^|/)(saves|logs|screenshots|backups|xaero|local|world|\.cache|usercache|crash-reports|mods-disabled)(/|$)|servers\.dat|\.jar$|\.disabled$|\.log$|\.key$|\.exe$|\.bak$|\.db$|ReactiveMusic\.json5|fingerprint\.json|\.env$|\.local\.' -or
        $f.Length -ge 100MB -or ($f.Attributes -band [IO.FileAttributes]::ReparsePoint)) { throw "Revise o arquivo $item antes de publicar." }
    if ($item -match '\.(txt|toml|json5?|snbt|js|properties|cfg|ini|yml|yaml)$' -and
        (Select-String -LiteralPath $f.FullName -Encoding UTF8 -Quiet -Pattern '(?i)[a-z]:[\\/]Users[\\/]|github_pat_|gh[pousr]_[a-zA-Z0-9]{20}|access_token|savedHomePositions|-----BEGIN [^-]*PRIVATE KEY|discord(app)?\.com/api/webhooks/')) {
        throw "Possivel dado pessoal em $item."
    }
}
Push-Location -LiteralPath $pack
try {
    & $cli refresh
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao gerar o indice Packwiz.' }
} finally { Pop-Location }
$ignorados = @(Invoke-PackGit -Comando @('ls-files','--others','--ignored','--exclude-standard','--','docs/pack'))
if ($ignorados.Count) { throw "O Git ignoraria arquivos do pack. Revise $($ignorados -join ', ')." }
$manuais = Get-Content -LiteralPath (Join-Path $repo 'docs\manuais.json') -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($m in $manuais) {
    if (!(Select-String -Path (Join-Path $pack 'mods\*.pw.toml') -SimpleMatch -Pattern ('filename = "' + $m.nome + '"') -Quiet)) { throw "Revise a pagina e manuais.json para $($m.nome)." }
}
Write-Host "Versao $versao"
Invoke-PackGit -Comando @('status','--short','--untracked-files=all','--','docs/pack','docs/manuais.json','docs/index.html')
if (!$Enviar) { Write-Host 'Revisao concluida. Nenhuma alteracao foi enviada.'; return }
Invoke-PackGit -Comando @('add','-A','--','docs/pack','docs/manuais.json','docs/index.html')
Invoke-PackGit -Comando @('commit','-m',"Atualiza Da Pedra ao Infinito para $versao")
Invoke-PackGit -Comando @('push','origin','main')
Write-Host 'Versao enviada. Confira o deploy no GitHub Pages.'
