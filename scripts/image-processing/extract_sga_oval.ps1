Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795637407577_42116397.png")

# Let's find bounding box of the non-white oval:
$minX = 1000; $maxX = 0; $minY = 1000; $maxY = 0;
for ($y = 0; $y -lt $src.Height; $y++) {
    for ($x = 0; $x -lt $src.Width; $x++) {
        $c = $src.GetPixel($x, $y)
        if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) {
            # Ignore the green circle marker at the top if any:
            # Marker in media 2 is at top center around y=20-50, x=100-120
            $isMarker = ($y -lt 40 -and $c.G -gt 150 -and $c.R -lt 100)
            if (-not $isMarker) {
                if ($x -lt $minX) { $minX = $x }
                if ($x -gt $maxX) { $maxX = $x }
                if ($y -lt $minY) { $minY = $y }
                if ($y -gt $maxY) { $maxY = $y }
            }
        }
    }
}

Write-Host "Oval bounds: X in [$minX, $maxX], Y in [$minY, $maxY]"
$w = $maxX - $minX + 1
$h = $maxY - $minY + 1
Write-Host "Width = $w, Height = $h"

# Crop the oval exactly:
$crop = $src.Clone((New-Object System.Drawing.Rectangle $minX, $minY, $w, $h), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# 2.5x enlargement + Bicubic interpolation
$targetW = [int]($w * 2.5)
$targetH = [int]($h * 2.5)

$hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($hd)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g.DrawImage($crop, 0, 0, $targetW, $targetH)
$g.Dispose()
$crop.Dispose()

# Advanced Edge Sharpening (Unsharp Mask)
$sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$amount = 0.45
for ($y = 1; $y -lt $targetH - 1; $y++) {
    for ($x = 1; $x -lt $targetW - 1; $x++) {
        $c = $hd.GetPixel($x, $y)
        # Keep pure white pixels pure white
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
Write-Host "Created HD oval image: sga-oval-specs-hd.png ($targetW x $targetH)"
