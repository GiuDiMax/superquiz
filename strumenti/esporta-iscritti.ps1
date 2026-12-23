# Scarica le iscrizioni dal database D1 e le salva in privato\iscritti.csv (per Excel).
# Uso, dalla cartella del progetto:
#   $env:CLOUDFLARE_API_TOKEN = "..."   (mai scrivere il token in un file)
#   powershell -ExecutionPolicy Bypass -File strumenti\esporta-iscritti.ps1
# File volutamente senza accenti: PowerShell 5.1 li leggerebbe male.
$ErrorActionPreference = 'Stop'
$radice = Split-Path -Parent $PSScriptRoot
$cartella = Join-Path $radice 'privato'
$file = Join-Path $cartella 'iscritti.csv'

$colonne = 'nome', 'telefono', 'film', 'musica', 'letteratura', 'italia', 'cultura_generale', 'mangia', 'porta', 'cosa_porta', 'necessita', 'piu_uno', 'piu_uno_nome', 'piu_uno_squadra', 'creata_il', 'aggiornata_il'
$query = 'SELECT ' + ($colonne -join ', ') + ' FROM iscrizioni ORDER BY nome COLLATE NOCASE'

$codificaPrima = [Console]::OutputEncoding
Push-Location $radice
try {
    [Console]::OutputEncoding = [Text.Encoding]::UTF8
    $uscita = (& npx --no-install wrangler d1 execute superquiz --remote --json --command $query) -join "`n"
    if ($LASTEXITCODE -ne 0) { Write-Host $uscita; throw "Wrangler non ha risposto correttamente (codice $LASTEXITCODE)." }
} finally {
    [Console]::OutputEncoding = $codificaPrima
    Pop-Location
}

# Wrangler puo' scrivere avvisi prima del JSON.
$inizio = [regex]::Match($uscita, '(?m)^\s*\[')
if (-not $inizio.Success) { throw "Risposta di Wrangler senza dati: $uscita" }
$json = ConvertFrom-Json $uscita.Substring($inizio.Index)
if (-not $json[0].success) { throw 'La lettura del database non e'' riuscita.' }
$righe = @($json[0].results)

function ConvertTo-Cella($valore, $colonna) {
    $t = [string]$valore
    if ($colonna -eq 'mangia' -or $colonna -eq 'porta' -or $colonna -eq 'piu_uno') {
        # 1 = si, 0 = no, vuoto = iscritto prima che ci fosse la domanda.
        if ($t -eq '1') { $t = 'Si' } elseif ($t -eq '0') { $t = 'No' }
    }
    if ($colonna -eq 'piu_uno_squadra') {
        $squadre = @{ obbligo_con = 'Obbligatoriamente con se'; meglio_con = 'Preferibilmente con se'; indifferente = 'Indifferente'; meglio_contro = 'Preferibilmente contro' }
        if ($squadre.ContainsKey($t)) { $t = $squadre[$t] }
    }
    if ($colonna -eq 'telefono' -and $t -match '^\+\d{8,15}$') {
        # Formula che vale il testo stesso: Excel mostra +39... senza trasformarlo in numero.
        $t = '="' + $t + '"'
    } elseif ($t -match '^\s*[=+\-@]' -or $t -match '^[\t\r]') {
        $t = "'" + $t
    }
    '"' + $t.Replace('"', '""') + '"'
}

$csv = New-Object System.Collections.Generic.List[string]
$csv.Add($colonne -join ';')
foreach ($r in $righe) {
    $csv.Add((@(foreach ($c in $colonne) { ConvertTo-Cella $r.$c $c }) -join ';'))
}

New-Item -ItemType Directory -Force $cartella | Out-Null
try {
    [IO.File]::WriteAllText($file, (($csv -join "`r`n") + "`r`n"), (New-Object Text.UTF8Encoding $true))
} catch {
    throw "Non riesco a scrivere $file. Se e' aperto in Excel, chiudilo e riprova."
}
Write-Host "Iscritti: $($righe.Count). Salvati in $file (date in ora UTC)."
Write-Host "Dopo la serata cancella il file e i dati online."
