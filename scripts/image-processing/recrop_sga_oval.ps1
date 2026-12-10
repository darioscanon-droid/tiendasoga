Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795637371136_bba55f70.png")

# Let's inspect the oval in media_1795637371136_bba55f70.png:
# Oval left starts around x=70, right is around x=430, top is around y=10, bottom around y=535.
# Let's find precise bounding box of the oval inside $src:
$minX = 1000; $maxX = 0; $minY = 1000; $maxY = 0;
for ($y = 0; $y -lt $src.Height; $y++) {
    for ($x = 0; $x -lt 480; $x++) {
        $c = $src.GetPixel($x, $y)
        if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Host "Oval in full screenshot: X in [$minX, $maxX], Y in [$minY, $maxY]"
$w = $maxX - $minX + 1
$h = $maxY - $minY + 1
Write-Host "Width = $w, Height = $h"

# Crop the raw oval image from original uncompressed pixels:
$crop = $src.Clone((New-Object System.Drawing.Rectangle $minX, $minY, $w, $h), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# Save at native high resolution first to avoid over-sharpening artifacts:
# Let's upscale with High Quality Bicubic, preserving soft realistic textures:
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

# Subtle, realistic clarity filter (subtle contrast enhancement, no crunchy edges):
$finalBmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$amount = 0.20
for ($y = 1; $y -lt $targetH - 1; $y++) {
    for ($x = 1; $x -lt $targetW - 1; $x++) {
        $c = $hd.GetPixel($x, $y)
        if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) {
            $finalBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, 255, 255, 255))
            continue
        }
        $cTop = $hd.GetPixel($x, $y - 1)
        $cBot = $hd.GetPixel($x, $y + 1)
        $cLeft = $hd.GetPixel($x - 1, $y)
        $cRight = $hd.GetPixel($x + 1, $y)
        
        $nR = [Math]::Min(255, [Math]::Max(0, [int]($c.R + $amount * (4 * $c.R - $cTop.R - $cBot.R - $cLeft.R - $cRight.R))))
        $nG = [Math]::Min(255, [Math]::Max(0, [int]($c.G + $amount * (4 * $c.G - $cTop.G - $cBot.G - $cLeft.G - $cRight.G))))
        $nB = [Math]::Min(255, [Math]::Max(0, [int]($c.B + $amount * (4 * $c.B - $cTop.B - $cBot.B - $cLeft.B - $cRight.B))))
        $finalBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $nR, $nG, $nB))
    }
}
for ($x = 0; $x -lt $targetW; $x++) {
    $finalBmp.SetPixel($x, 0, $hd.GetPixel($x, 0))
    $finalBmp.SetPixel($x, $targetH - 1, $hd.GetPixel($x, $targetH - 1))
}
for ($y = 0; $y -lt $targetH; $y++) {
    $finalBmp.SetPixel(0, $y, $hd.GetPixel(0, $y))
    $finalBmp.SetPixel($targetW - 1, $y, $hd.GetPixel($targetW - 1, $y))
}
$hd.Dispose()

$finalBmp.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-oval-specs-hd.png", [System.Drawing.Imaging.ImageFormat]::Png)
$finalBmp.Dispose()
$src.Dispose()
Write-Host "Created crystal clear realistic image: sga-oval-specs-hd.png ($targetW x $targetH)"
