$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'brand/favicon-circle-source.png'
$provenancePath = Join-Path $root 'brand/icon-provenance.json'
$provenance = Get-Content -LiteralPath $provenancePath -Raw | ConvertFrom-Json
$old = @($provenance.files | Where-Object { $_.path -match '^public/icons/(favicon-|apple-touch-icon\.)' })
$records = @($provenance.files | Where-Object { $_.path -notmatch '^public/icons/(favicon-|apple-touch-icon\.)|^public/favicon.ico$|^brand/favicon-circle-source.png$' })
function Add-Record([string]$relative) {
  $path = Join-Path $root $relative
  [pscustomobject]@{ path = $relative; sha256 = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant(); bytes = (Get-Item -LiteralPath $path).Length }
}
$records += Add-Record 'brand/favicon-circle-source.png'
$themeCss = Get-Content -LiteralPath (Join-Path $root "src/styles/global.css") -Raw
$backgroundMatch = [regex]::Match($themeCss, '--brand-surface:\s*(#[0-9a-fA-F]{6})')
if (-not $backgroundMatch.Success) { throw "Missing brand background token" }
$shortcutBackground = [System.Drawing.ColorTranslator]::FromHtml($backgroundMatch.Groups[1].Value)
$source = [System.Drawing.Image]::FromFile($sourcePath)
try {
  foreach ($size in @(32, 96, 180, 512)) {
    $bitmap = [System.Drawing.Bitmap]::new($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    try {
      $isShortcut = $size -in @(180, 512)
      if ($isShortcut) { $graphics.Clear($shortcutBackground) } else { $graphics.Clear([System.Drawing.Color]::Transparent) }
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $graphics.DrawImage($source, 0, 0, $size, $size)
      $stream = [System.IO.MemoryStream]::new()
      try {
        $bitmap.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png)
        $bytes = $stream.ToArray()
      } finally { $stream.Dispose() }
      $hash = [System.Convert]::ToHexString([System.Security.Cryptography.SHA256]::HashData($bytes)).ToLowerInvariant()
      $name = if ($size -eq 32) { 'favicon-32x32' } elseif ($size -eq 180) { 'apple-touch-icon' } else { "favicon-$size" }
      $relative = "public/icons/$name.$($hash.Substring(0, 12)).png"
      [System.IO.File]::WriteAllBytes((Join-Path $root $relative), $bytes)
      $records += Add-Record $relative
    } finally { $graphics.Dispose(); $bitmap.Dispose() }
  }
} finally { $source.Dispose() }

# Uncompressed 32-bit ICO preserves PNG alpha and supplies a legacy AND mask.
$record = $records | Where-Object { $_.path -match '/favicon-32x32\.' }
$bitmap = [System.Drawing.Bitmap]::new((Join-Path $root $record.path))
$stream = [System.IO.MemoryStream]::new()
$writer = [System.IO.BinaryWriter]::new($stream)
try {
  $writer.Write([uint16]0); $writer.Write([uint16]1); $writer.Write([uint16]1)
  $writer.Write([byte]32); $writer.Write([byte]32); $writer.Write([byte]0); $writer.Write([byte]0)
  $writer.Write([uint16]1); $writer.Write([uint16]32)
  $writer.Write([uint32]4264); $writer.Write([uint32]22)
  $writer.Write([uint32]40); $writer.Write([int32]32); $writer.Write([int32]64)
  $writer.Write([uint16]1); $writer.Write([uint16]32); $writer.Write([uint32]0)
  $writer.Write([uint32]4096)
  1..4 | ForEach-Object { $writer.Write([uint32]0) }
  for ($y = 31; $y -ge 0; $y--) {
    for ($x = 0; $x -lt 32; $x++) {
      $pixel = $bitmap.GetPixel($x, $y)
      $writer.Write([byte]$pixel.B); $writer.Write([byte]$pixel.G); $writer.Write([byte]$pixel.R); $writer.Write([byte]$pixel.A)
    }
  }
  for ($y = 31; $y -ge 0; $y--) {
    $mask = [byte[]]::new(4)
    for ($x = 0; $x -lt 32; $x++) {
      if ($bitmap.GetPixel($x, $y).A -eq 0) { $mask[[int][Math]::Floor($x / 8)] = $mask[[int][Math]::Floor($x / 8)] -bor (128 -shr ($x % 8)) }
    }
    $writer.Write($mask)
  }
  [System.IO.File]::WriteAllBytes((Join-Path $root 'public/favicon.ico'), $stream.ToArray())
} finally { $bitmap.Dispose(); $writer.Dispose(); $stream.Dispose() }
$records += Add-Record 'public/favicon.ico'
foreach ($record in $old) {
  if ($record.path -notin $records.path -and $record.path -match '^public/icons/(favicon-[a-z0-9.-]+|apple-touch-icon\.[a-f0-9]{12})\.png$') {
    Remove-Item -LiteralPath (Join-Path $root $record.path)
  }
}
$provenance.processing = 'Author-supplied rose artwork is preserved. The 180px touch icon and 512px shortcut candidate are composited on an opaque, edge-to-edge background from --brand-surface; the 32px and 96px favicons and ICO retain their circular transparency. Header and OGP assets are unchanged. PNG URLs contain SHA-256 prefixes; explicit ICO URL uses its SHA-256 prefix as a cache version.'
$provenance.files = $records
$provenance | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $provenancePath -Encoding utf8
