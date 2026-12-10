Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795636965485_412a17ed.png")

# Let's crop away any white borders if any:
# In media_1795636965485_412a17ed.png:
# Check margins:
$minX = 0; $maxX = $src.Width - 1; $minY = 0; $maxY = $src.Height - 1;

for ($x = 0; $x -lt $src.Width; $x++) {
    $c = $src.GetPixel($x, [int]($src.Height/2))
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { $minX = $x; break }
}
for ($x = $src.Width - 1; $x -ge 0; $x--) {
    $c = $src.GetPixel($x, [int]($src.Height/2))
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { $maxX = $x; break }
}
for ($y = 0; $y -lt $src.Height; $y++) {
    $c = $src.GetPixel([int]($src.Width/2), $y)
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { $minY = $y; break }
}
for ($y = $src.Height - 1; $y -ge 0; $y--) {
    $c = $src.GetPixel([int]($src.Width/2), $y)
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { $maxY = $y; break }
}

Write-Host "Photo bounds: X in [$minX, $maxX], Y in [$minY, $maxY]"
$w = $maxX - $minX + 1
$h = $maxY - $minY + 1

$crop = $src.Clone((New-Object System.Drawing.Rectangle $minX, $minY, $w, $h), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# 2x High Quality Upscale
$targetW = $w * 2
$targetH = $h * 2
$hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($hd)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g.DrawImage($crop, 0, 0, $targetW, $targetH)
$g.Dispose()
$crop.Dispose()

# Apply Unsharp Mask
$sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$amount = 0.40
for ($y = 1; $y -lt $targetH - 1; $y++) {
    for ($x = 1; $x -lt $targetW - 1; $x++) {
        $c = $hd.GetPixel($x, $y)
        $cTop = $hd.GetPixel($x, $y - 1)
        $cBot = $hd.GetPixel($x, $y + 1)
        $cLeft = $hd.GetPixel($x - 1, $y)
        $cRight = $hd.GetPixel($x + 1, $y)
        
        $nR = [Math]::Min(255, [Math]::Max(0, [int]($c.R + $amount * (4 * $c.R - $cTop.R - $cBot.R - $cLeft.R - $cRight.R))))
        $nG = [Math]::Min(255, [Math]::Max(0, [int]($c.G + $amount * (4 * $c.G - $cTop.G - $cBot.G - $cLeft.G - $cRight.G))))
        $nB = [Math]::Min(255, [Math]::Max(0, [int]($c.B + $amount * (4 * $c.B - $cTop.B - $cBot.B - $cLeft.B - $cRight.B))))
        $sharp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $nR, $nG, $nB))
    }
}
for ($x = 0; $x -lt $targetW; $x++) {
    $sharp.SetPixel($x, 0, $hd.GetPixel($x, 0))
    $sharp.SetPixel($x, $targetH - 1, $hd.GetPixel($x, $targetH - 1))
}
for ($y = 0; $y -lt $targetH; $y++) {
    $sharp.SetPixel(0, $y, $hd.GetPixel(0, $y))
    $sharp.SetPixel($targetW - 1, $y, $hd.GetPixel($targetW - 1, $y))
}
$hd.Dispose()

$sharp.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-presentation-hd.png", [System.Drawing.Imaging.ImageFormat]::Png)
$sharp.Dispose()
$src.Dispose()
Write-Host "Created HD image: sga-presentation-hd.png ($targetW x $targetH)"
