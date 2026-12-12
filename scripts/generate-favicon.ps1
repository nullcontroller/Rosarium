$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'brand/site-icon-original.jpg'
$provenancePath = Join-Path $root 'brand/icon-provenance.json'
$provenance = Get-Content -LiteralPath $provenancePath -Raw | ConvertFrom-Json
$old = @($provenance.files | Where-Object { $_.path -match '^public/(icons/(favicon-|apple-touch-icon\.|brand-mark-)|og/)' })
$records = @($provenance.files | Where-Object { $_.path -notmatch '^public/(icons/|og/|favicon.ico$)|^brand/' })
function Add-Record([string]$relative) {
  $path = Join-Path $root $relative
  [pscustomobject]@{ path = $relative; sha256 = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant(); bytes = (Get-Item -LiteralPath $path).Length }
}
$records += Add-Record 'brand/site-icon-original.jpg'
# The author's RGB original has a black exterior around the purple disc.
# Flood-fill only edge-connected dark pixels. The flower is never regenerated.
$original = [System.Drawing.Bitmap]::new($sourcePath)
$original.Save((Join-Path $root "brand/site-icon-source.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$records += Add-Record "brand/site-icon-source.png"
$fullbleed = $original.Clone([System.Drawing.Rectangle]::new(0, 0, $original.Width, $original.Height), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$background = $original.GetPixel([int]($original.Width / 2), 20)
$queue = [System.Collections.Generic.Queue[int]]::new()
$visited = [bool[]]::new($original.Width * $original.Height)
foreach ($index in @(0, ($original.Width - 1), (($original.Height - 1) * $original.Width), ($original.Width * $original.Height - 1))) { $queue.Enqueue($index) }
$filled = 0
while ($queue.Count -gt 0) {
  $index = $queue.Dequeue()
  if ($visited[$index]) { continue }
  $visited[$index] = $true
  $x = $index % $original.Width
  $y = [int][Math]::Floor($index / $original.Width)
  $pixel = $original.GetPixel($x, $y)
  if ($pixel.R -ge 45 -or $pixel.G -ge 12 -or $pixel.B -ge 25) { continue }
  $fullbleed.SetPixel($x, $y, $background)
  $filled++
  if ($x -gt 0) { $queue.Enqueue($index - 1) }
  if ($x -lt $original.Width - 1) { $queue.Enqueue($index + 1) }
  if ($y -gt 0) { $queue.Enqueue($index - $original.Width) }
  if ($y -lt $original.Height - 1) { $queue.Enqueue($index + $original.Width) }
}
$renderPath = Join-Path $root 'brand/site-icon-fullbleed.png'
$fullbleed.Save($renderPath, [System.Drawing.Imaging.ImageFormat]::Png)
$fullbleed.Dispose(); $original.Dispose()
$records += Add-Record 'brand/site-icon-fullbleed.png'
Write-Host "Filled $filled exterior pixels; flower and gold artwork preserved."
$source = [System.Drawing.Image]::FromFile($renderPath)
try {
  foreach ($size in @(32, 96, 180, 512)) {
    $bitmap = [System.Drawing.Bitmap]::new($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    try {
      $graphics.Clear($background)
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
      if ($size -eq 96) {
        $brandRelative = "public/icons/brand-mark-96.$($hash.Substring(0, 12)).png"
        [System.IO.File]::WriteAllBytes((Join-Path $root $brandRelative), $bytes)
        $records += Add-Record $brandRelative
      }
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
# Replace only the icon rectangle in existing OGP assets; text/layout stay exact.
foreach ($og in @($old | Where-Object { $_.path.StartsWith('public/og/') })) {
  $ogBitmap = [System.Drawing.Bitmap]::new((Join-Path $root $og.path))
  $graphics = [System.Drawing.Graphics]::FromImage($ogBitmap)
  $icon = [System.Drawing.Image]::FromFile($renderPath)
  try {
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.DrawImage($icon, 865, 148, 250, 250)
    $stream = [System.IO.MemoryStream]::new()
    try { $ogBitmap.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png); $bytes = $stream.ToArray() } finally { $stream.Dispose() }
    $hash = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($bytes)).ToLowerInvariant()
    $relative = $og.path -replace '\.[a-f0-9]{12}(?=\.png$)', ".$($hash.Substring(0, 12))"
    [System.IO.File]::WriteAllBytes((Join-Path $root $relative), $bytes)
    $records += Add-Record $relative
  } finally { $icon.Dispose(); $graphics.Dispose(); $ogBitmap.Dispose() }
}

foreach ($record in $old) {
  if ($record.path -notin $records.path -and $record.path -match '^public/(icons/(favicon-[a-z0-9.-]+|apple-touch-icon\.[a-f0-9]{12}|brand-mark-96\.[a-f0-9]{12})|og/[a-z-]+\.[a-f0-9]{12})\.png$') {
    Remove-Item -LiteralPath (Join-Path $root $record.path)
  }
}
$provenance.source = 'Author-supplied official Rosarium rose icon (JPEG bytes in a .png attachment), 2026-12-12; original SHA-256 7e8a5c90af375306742b5774997ed455c9aec242898f78b9389efa421c52456f'
$provenance.processing = 'Only edge-connected black exterior pixels in the original are filled with the original purple background RGB(55,0,31). Flower and gold pixels are preserved. All header, PNG favicons, touch icon and ICO derivatives are fully opaque. No border or white canvas is added. Only the existing OGP icon rectangle (865,148,250,250) is replaced; all other OGP pixels are unchanged. PNG URLs use SHA-256 prefixes; ICO URL uses a hash version.'
$provenance.files = $records
$provenance | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $provenancePath -Encoding utf8
