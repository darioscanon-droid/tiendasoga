Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795657493778_bd3063cd.png"
$fullImg = [System.Drawing.Bitmap]::FromFile($srcPath)

# Crop inner photo: x=50, y=9, w=378, h=528
$cropRect = New-Object System.Drawing.Rectangle 50, 9, 378, 528
$cropBmp = $fullImg.Clone($cropRect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$fullImg.Dispose()

# Upscale 2.5x for ultra HD (945 x 1320)
$targetW = [int]($cropBmp.Width * 2.5)
$targetH = [int]($cropBmp.Height * 2.5)

$hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($hd)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

$g.DrawImage($cropBmp, 0, 0, $targetW, $targetH)
$g.Dispose()
$cropBmp.Dispose()

# Unsharp Mask Sharpening
$finalBmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$amount = 0.38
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
$outPath = "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sgsst-presentation-hd.png"
$finalBmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$finalBmp.Dispose()
Write-Host "Created HD presentation photo: $outPath ($targetW x $targetH)"
