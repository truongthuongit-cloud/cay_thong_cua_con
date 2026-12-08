# Vẽ lại hình xem trước (og-*.png, 1200x630) và icon (icon-*-192/512.png) vào thư mục img/.
# Chạy:  powershell -ExecutionPolicy Bypass -File tools\make-images.ps1
param([string]$Out = (Join-Path $PSScriptRoot '..\img'))
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path

function Get-Color([string]$hex, [int]$alpha = 255) {
  $c = [System.Drawing.ColorTranslator]::FromHtml($hex)
  [System.Drawing.Color]::FromArgb($alpha, $c)
}
function New-Pt([double]$x, [double]$y) { New-Object System.Drawing.PointF ([float]$x), ([float]$y) }

function Add-Tree($g, [double]$cx, [double]$top, [double]$h) {
  # 3 tầng lá, thân, ngôi sao, quả châu. $top là đỉnh tầng lá trên cùng; ngôi sao nằm quanh $top.
  $green = New-Object System.Drawing.SolidBrush (Get-Color '#1f8a57')
  $light = New-Object System.Drawing.SolidBrush (Get-Color '#2fa36b')
  $layers = @(@(0.00, 0.42, 0.28), @(0.20, 0.70, 0.38), @(0.42, 0.97, 0.48))
  $trunk = New-Object System.Drawing.SolidBrush (Get-Color '#7a4a26')
  $g.FillRectangle($trunk, [float]($cx - $h * 0.07), [float]($top + $h * 0.9), [float]($h * 0.14), [float]($h * 0.15))
  foreach ($l in $layers) {
    $yt = $top + $h * $l[0]; $yb = $top + $h * $l[1]; $w = $h * $l[2]
    $g.FillPolygon($green, [System.Drawing.PointF[]]@((New-Pt $cx $yt), (New-Pt ($cx + $w) $yb), (New-Pt ($cx - $w) $yb)))
    $g.FillPolygon($light, [System.Drawing.PointF[]]@((New-Pt $cx $yt), (New-Pt $cx $yb), (New-Pt ($cx - $w) $yb)))
  }
  $orn = @(@(-0.08, 0.30, '#d7263d'), @(0.12, 0.36, '#f6b93b'), @(-0.18, 0.60, '#3aa0ff'), @(0.06, 0.56, '#d7263d'),
           @(0.24, 0.64, '#c45cff'), @(-0.30, 0.90, '#f6b93b'), @(-0.04, 0.84, '#d7263d'), @(0.28, 0.92, '#3aa0ff'))
  $r = $h * 0.045
  foreach ($o in $orn) {
    $b = New-Object System.Drawing.SolidBrush (Get-Color $o[2])
    $g.FillEllipse($b, [float]($cx + $h * $o[0] - $r), [float]($top + $h * $o[1] - $r), [float]($r * 2), [float]($r * 2))
  }
  # ngôi sao 5 cánh
  $R = $h * 0.10; $ri = $R * 0.45; $pts = @()
  for ($k = 0; $k -lt 10; $k++) {
    $rad = if ($k % 2 -eq 0) { $R } else { $ri }
    $a = -[Math]::PI / 2 + $k * [Math]::PI / 5
    $pts += New-Pt ($cx + $rad * [Math]::Cos($a)) ($top + $rad * [Math]::Sin($a))
  }
  $g.FillPolygon((New-Object System.Drawing.SolidBrush (Get-Color '#f6b93b')), [System.Drawing.PointF[]]$pts)
}

function Add-Snow($g, [int]$w, [int]$hgt, [int]$n, [int]$seed) {
  $rnd = New-Object System.Random $seed
  $b = New-Object System.Drawing.SolidBrush (Get-Color '#ffffff' 70)
  for ($k = 0; $k -lt $n; $k++) {
    $s = 4 + $rnd.NextDouble() * 8
    $g.FillEllipse($b, [float]($rnd.NextDouble() * $w), [float]($rnd.NextDouble() * $hgt), [float]$s, [float]$s)
  }
}

function New-Canvas([int]$w, [int]$h) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'; $g.InterpolationMode = 'HighQualityBicubic'
  return @($bmp, $g)
}

function Fill-Bg($g, [int]$w, [int]$h, [string]$c1, [string]$c2) {
  $rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $br = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, (Get-Color $c1), (Get-Color $c2), 60
  $g.FillRectangle($br, $rect)
}

$kids = @(
  @{ id = 'trai'; label = 'bé trai'; c1 = '#2a70c4'; c2 = '#184c8c' },
  @{ id = 'gai';  label = 'bé gái';  c1 = '#d6578f'; c2 = '#a3325f' }
)

foreach ($k in $kids) {
  # hình xem trước khi gửi link
  $bmp, $g = New-Canvas 1200 630
  Fill-Bg $g 1200 630 $k.c1 $k.c2
  Add-Snow $g 1200 630 70 7
  Add-Tree $g 930 120 420
  $white = [System.Drawing.Brushes]::White
  $soft = New-Object System.Drawing.SolidBrush (Get-Color '#ffffff' 220)
  $big = New-Object System.Drawing.Font 'Segoe UI', 80, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $mid = New-Object System.Drawing.Font 'Segoe UI', 38, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $sm = New-Object System.Drawing.Font 'Segoe UI', 30, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('Cây thông', $big, $white, 70, 130)
  $g.DrawString("của $($k.label)", $big, $white, 70, 228)
  $g.DrawString('Tập nói 8 câu tiếng Anh Giáng sinh', $mid, $soft, 74, 370)
  $g.DrawString('Mỗi câu nói được treo một quả châu', $sm, $soft, 74, 430)
  $g.DrawString('Đủ 8 câu, ngôi sao trên đỉnh sáng!', $sm, $soft, 74, 472)
  $bmp.Save((Join-Path $Out "og-$($k.id).png"), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()

  # icon màn hình chính (vẽ trong vùng an toàn 80% ở giữa để không bị cắt khi máy bo tròn)
  foreach ($s in 192, 512) {
    $bmp, $g = New-Canvas $s $s
    Fill-Bg $g $s $s $k.c1 $k.c2
    Add-Tree $g ($s / 2) ($s * 0.24) ($s * 0.58)
    $bmp.Save((Join-Path $Out "icon-$($k.id)-$s.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose()
  }
}
Get-ChildItem $Out | Select-Object Name, Length
