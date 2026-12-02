# Локальная подготовка растровых ассетов по плану scripts/figma-image-plan.json.
#
# Нужна, когда /v1/images у Figma недоступен (квота) или S3-хост слишком медленный:
# картинки уже скачаны как оригиналы в .figma-export-temp/refs, остаётся нарезать их
# по слотам брейкпоинтов.
#
#   powershell -ExecutionPolicy Bypass -File scripts/fit-images.ps1
#   powershell -ExecutionPolicy Bypass -File scripts/fit-images.ps1 -Only photo-4-mobile,map-tablet
#
# fit = "cover"   — FILL в макете: центральный кроп под пропорции слота, затем ресайз в 2x;
# fit = "stretch" — STRETCH в макете: растяжение на весь слот (как в макете, с искажением);
# action = "copy"  — исходник уже ровно 2x слота, копируется байт-в-байт;
# action = "keep"  — файл один на все брейкпоинты, не трогаем.

param(
  [string]$Plan = "scripts/figma-image-plan.json",
  [string]$Dir = "public/image",
  [string]$Refs = ".figma-export-temp/refs",
  [string[]]$Only = @()
)

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$planPath = if ([System.IO.Path]::IsPathRooted($Plan)) { $Plan } else { Join-Path $root $Plan }
$dirPath = if ([System.IO.Path]::IsPathRooted($Dir)) { $Dir } else { Join-Path $root $Dir }
$refsPath = if ([System.IO.Path]::IsPathRooted($Refs)) { $Refs } else { Join-Path $root $Refs }

$spec = Get-Content $planPath -Raw -Encoding UTF8 | ConvertFrom-Json
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }

if (-not (Test-Path $dirPath)) { New-Item -ItemType Directory -Path $dirPath -Force | Out-Null }

function Get-Source([string]$sha1) {
  $hit = Get-ChildItem -Path $refsPath -Filter "$sha1.*" -File | Select-Object -First 1
  if (-not $hit) { throw "нет исходника $sha1 в $refsPath" }
  return $hit
}

function Save-Jpeg($bitmap, [string]$path) {
  $enc = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)
  $bitmap.Save($path, $jpegCodec, $enc)
  $enc.Dispose()
}

$count = 0
foreach ($j in $spec.jobs) {
  if ($Only.Count -gt 0 -and $Only -notcontains $j.name) { continue }
  if ($j.action -eq "keep") { continue }

  if ($j.action -eq "copy") {
    $src = Get-Source $j.source
    $target = Join-Path $dirPath "$($j.name).$($j.format)"
    Copy-Item $src.FullName $target -Force
    Write-Host ("= {0}.{1}  {2}x{3}  (копия исходника)" -f $j.name, $j.format, $j.width, $j.height)
    $count++
    continue
  }

  $src = Get-Source $j.source
  $image = [System.Drawing.Image]::FromFile($src.FullName)
  try {
    $outW = [int]$j.width
    $outH = [int]$j.height
    $isPng = $j.format -eq "png"
    $pixelFormat = if ($isPng) { [System.Drawing.Imaging.PixelFormat]::Format32bppArgb } else { [System.Drawing.Imaging.PixelFormat]::Format24bppRgb }
    $canvas = New-Object System.Drawing.Bitmap($outW, $outH, $pixelFormat)
    $graphics = [System.Drawing.Graphics]::FromImage($canvas)
    try {
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      if ($isPng) { $graphics.Clear([System.Drawing.Color]::Transparent) } else { $graphics.Clear([System.Drawing.Color]::White) }

      if ($j.fit -eq "stretch") {
        $srcRect = New-Object System.Drawing.Rectangle(0, 0, $image.Width, $image.Height)
      } else {
        $targetAspect = [double]$j.box.w / [double]$j.box.h
        $srcAspect = [double]$image.Width / [double]$image.Height
        if ($srcAspect -gt $targetAspect) {
          $cropH = $image.Height
          $cropW = [int][Math]::Round($image.Height * $targetAspect)
          $cropX = [int][Math]::Floor(($image.Width - $cropW) / 2)
          $cropY = 0
        } else {
          $cropW = $image.Width
          $cropH = [int][Math]::Round($image.Width / $targetAspect)
          $cropX = 0
          $cropY = [int][Math]::Floor(($image.Height - $cropH) / 2)
        }
        $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
      }

      $dstRect = New-Object System.Drawing.Rectangle(0, 0, $outW, $outH)
      $graphics.DrawImage($image, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    } finally {
      $graphics.Dispose()
    }

    $target = Join-Path $dirPath "$($j.name).$($j.format)"
    if ($isPng) { $canvas.Save($target, [System.Drawing.Imaging.ImageFormat]::Png) } else { Save-Jpeg $canvas $target }
    $canvas.Dispose()
    Write-Host ("+ {0}.{1}  {2}x{3}  ({4} {5}x{6})" -f $j.name, $j.format, $outW, $outH, $j.fit, $j.box.w, $j.box.h)
    $count++
  } finally {
    $image.Dispose()
  }
}

Write-Host "`nГотово: файлов $count → $dirPath"
