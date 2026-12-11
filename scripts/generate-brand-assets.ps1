param(
  [Parameter(Mandatory = $true)]
  [string]$Source,
  [string]$TransparentSource
)

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$brandDir = Join-Path $root "brand"
$iconDir = Join-Path $root "public/icons"
$ogDir = Join-Path $root "public/og"
New-Item -ItemType Directory -Force -Path $brandDir, $iconDir, $ogDir | Out-Null
$sourceAsset = Join-Path $brandDir "site-icon-source.png"
$resolvedSource = (Resolve-Path -LiteralPath $Source).Path
if ($resolvedSource -ne $sourceAsset) {
  Copy-Item -LiteralPath $resolvedSource -Destination $sourceAsset -Force
}
$renderAsset = $sourceAsset
if ($TransparentSource) {
  $renderAsset = (Resolve-Path -LiteralPath $TransparentSource).Path
}

$themeCss = Get-Content (Join-Path $root "src/styles/global.css") -Raw
function Get-BrandColor([string]$token) {
  $match = [regex]::Match($themeCss, [regex]::Escape($token) + ':\s*(#[0-9a-fA-F]{6})')
  if (-not $match.Success) { throw "Missing brand token: $token" }
  return [System.Drawing.ColorTranslator]::FromHtml($match.Groups[1].Value)
}
$rose = Get-BrandColor "--accent"
$deepRose = Get-BrandColor "--brand-surface"
$gold = Get-BrandColor "--brand-gold"
$offWhite = Get-BrandColor "--brand-ink"
$muted = Get-BrandColor "--brand-line"

function New-Graphics([System.Drawing.Bitmap]$bitmap) {
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  return $graphics
}

function Save-SquareIcon([string]$path, [int]$size, [double]$scale, [bool]$opaque = $false) {
  $source = [System.Drawing.Image]::FromFile($renderAsset)
  $bitmap = [System.Drawing.Bitmap]::new($size, $size)
  $graphics = New-Graphics $bitmap
  if ($opaque) { $graphics.Clear($deepRose) } else { $graphics.Clear([System.Drawing.Color]::Transparent) }
  $drawSize = [int]($size * $scale)
  $offset = [int](($size - $drawSize) / 2)
  $graphics.DrawImage($source, $offset, $offset, $drawSize, $drawSize)
  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $bitmap.Dispose()
  $source.Dispose()
}

function Get-Font([float]$size, [System.Drawing.FontStyle]$style) {
  foreach ($name in @("Yu Gothic UI", "Meiryo UI", "Arial")) {
    try { return [System.Drawing.Font]::new($name, $size, $style, [System.Drawing.GraphicsUnit]::Pixel) } catch {}
  }
  return [System.Drawing.Font]::new([System.Drawing.FontFamily]::GenericSansSerif, $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
}

function Save-Ogp([string]$path, [string]$eyebrow, [string]$title, [string]$subtitle, [string]$footer) {
  $bitmap = [System.Drawing.Bitmap]::new(1200, 630)
  $graphics = New-Graphics $bitmap
  $graphics.Clear($deepRose)
  $graphics.FillRectangle([System.Drawing.SolidBrush]::new($rose), 0, 0, 1200, 14)
  $graphics.FillRectangle([System.Drawing.SolidBrush]::new($gold), 74, 94, 8, 440)

  $eyebrowFont = Get-Font 22 ([System.Drawing.FontStyle]::Bold)
  $titleFont = Get-Font 58 ([System.Drawing.FontStyle]::Bold)
  $subtitleFont = Get-Font 30 ([System.Drawing.FontStyle]::Regular)
  $footerFont = Get-Font 22 ([System.Drawing.FontStyle]::Regular)
  $goldBrush = [System.Drawing.SolidBrush]::new($gold)
  $whiteBrush = [System.Drawing.SolidBrush]::new($offWhite)
  $mutedBrush = [System.Drawing.SolidBrush]::new($muted)
  $graphics.DrawString($eyebrow, $eyebrowFont, $goldBrush, 116, 116)
  $graphics.DrawString($title, $titleFont, $whiteBrush, 108, 185)
  $subtitleRect = [System.Drawing.RectangleF]::new(112, 282, 690, 110)
  $graphics.DrawString($subtitle, $subtitleFont, $whiteBrush, $subtitleRect)
  $graphics.DrawString($footer, $footerFont, $mutedBrush, 114, 458)

  $icon = [System.Drawing.Image]::FromFile($renderAsset)
  $graphics.DrawImage($icon, 865, 148, 250, 250)
  $graphics.DrawString("rosarium-tech.com", $footerFont, $mutedBrush, 862, 500)

  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $icon.Dispose()
  foreach ($item in @($eyebrowFont, $titleFont, $subtitleFont, $footerFont, $goldBrush, $whiteBrush, $mutedBrush)) { $item.Dispose() }
  $graphics.Dispose()
  $bitmap.Dispose()
}

Save-SquareIcon (Join-Path $iconDir "apple-touch-icon.png") 180 1.0 $true
Save-SquareIcon (Join-Path $iconDir "favicon-32x32.png") 32 1.0
Save-SquareIcon (Join-Path $iconDir "brand-mark-96.png") 96 1.0

Save-Ogp (Join-Path $ogDir "site.png") "PERSONAL SITE" "Rosarium" "立林 裕太朗・応用AI / 要件定義 / システム企画" "AI Design / AI数学論 / Practices / Case Studies"
Save-Ogp (Join-Path $ogDir "career.png") "立林 裕太朗" "Own Career" "応用AI・要件定義を軸に、システム企画へ専門性を広げる" "OWN CAREER"
Save-Ogp (Join-Path $ogDir "ai-design.png") "SYSTEM DESIGN" "AI Design" "AIを業務システムへ組み込むための設計知識" "Applied AI / Architecture / Evaluation / Operations"

