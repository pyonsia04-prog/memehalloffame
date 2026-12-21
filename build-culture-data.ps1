$ErrorActionPreference = 'Stop'
$articles = @(
  @('HOF-001','en','Doge_(meme)'),
  @('EX-03','en','This_Is_Fine'),
  @('EX-04','en','Nyan_Cat'),
  @('EX-12','en','Distracted_boyfriend'),
  @('EX-86','en','Grumpy_Cat'),
  @('EX-88','en','Dancing_Pallbearers'),
  @('EX-99','en','Rickrolling'),
  @('EX-100','en','LOLcat'),
  @('EX-101','en','Trollface'),
  @('EX-102','en','Rage_comic'),
  @('EX-105','en','Keyboard_Cat'),
  @('EX-106','en','Gangnam_Style'),
  @('EX-107','en','Harlem_shake_(meme)'),
  @('EX-108','en','Ice_Bucket_Challenge'),
  @('EX-110','en','Pepe_the_Frog'),
  @('EX-111','en','Mannequin_Challenge'),
  @('EX-115','en','Salt_Bae'),
  @('EX-119','en','Success_Kid'),
  @('EX-120','en','Bad_Luck_Brian'),
  @('EX-268','en','Dramatic_Chipmunk'),
  @('EX-269','en','Numa_Numa'),
  @('EX-199','ja','現場猫'),
  @('EX-260','ja','ぬるぽ'),
  @('EX-161','ja','激おこぷんぷん丸')
)
$end = (Get-Date -Day 1).AddDays(-1).ToString('yyyyMMdd')
$rows = @()
if (Test-Path 'culture-data.js') {
  $previous = [IO.File]::ReadAllText((Join-Path (Get-Location) 'culture-data.js')) -replace '^globalThis\.MemeCultureData=','' -replace ';$',''
  $rows = @((ConvertFrom-Json $previous).rows)
}
foreach ($a in $articles) {
  $id, $lang, $title = $a
  if ($rows.id -contains $id) { continue }
  $encoded = [Uri]::EscapeDataString($title)
  $url = "https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/$lang.wikipedia/all-access/user/$encoded/monthly/20160101/$end"
  try {
    $response = Invoke-RestMethod -Uri $url -Headers @{'User-Agent'='MemeHallArchive/1.0 (public culture research)'}
    $months = @($response.items | ForEach-Object { @{ month = $_.timestamp.Substring(0,6); views = $_.views } })
    if ($months.Count -ge 36) {
      $rows += @{ id=$id; language=$lang; title=$title; months=$months; article="https://$lang.wikipedia.org/wiki/$encoded"; dataSource=$url }
    }
    Write-Output "$id $title : $($months.Count) months"
  } catch { Write-Output "$id $title : unavailable ($($_.Exception.Message))" }
  Start-Sleep -Milliseconds 1800
}
$result = @{ collected=(Get-Date).ToString('yyyy-MM-dd'); rows=$rows }
$json = ConvertTo-Json -InputObject $result -Depth 8 -Compress
[System.IO.File]::WriteAllText((Join-Path (Get-Location) 'culture-data.js'), "globalThis.MemeCultureData=$json;", [System.Text.UTF8Encoding]::new($false))
