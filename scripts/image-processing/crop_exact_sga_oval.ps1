Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795637371136_bba55f70.png")

# Exact oval bounding box:
# X: [65, 434] -> width = 370
# Y: [0, 544] -> height = 545
$w = 370
$h = 545

$crop = $src.Clone((New-Object System.Drawing.Rectangle 65, 0, $w, $h), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# High Quality 2x upscale with smooth photographic texture
$targetW = [int]($w * 2)
$targetH = [int]($h * 2)

$hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($hd)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g.DrawImage($crop, 0, 0, $targetW, $targetH)
$g.Dispose()
$crop.Dispose()

# Subtle, natural contrast and edge enhancement (unsharp mask with amount=0.25)
$sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$amount = 0.25
for ($y = 1; $y -lt $targetH - 1; $y++) {
    for ($x = 1; $x -lt $targetW - 1; $x++) {
        $c = $hd.GetPixel($x, $y)
        if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) {
            $sharp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, 255, 255, 255))
            continue
        }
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

$sharp.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-oval-specs-hd.png", [System.Drawing.Imaging.ImageFormat]::Png)
$sharp.Dispose()
$src.Dispose()
Write-Host "Created exact bounds realistic oval image: sga-oval-specs-hd.png ($targetW x $targetH)"
