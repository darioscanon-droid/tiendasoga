Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795640256412_fb8d8ff9.png")

function CreateHdCrisp($cropBmp, $outPath) {
    # 3x enlargement: ~700 x 950 px (Super HD)
    $targetW = [int]($cropBmp.Width * 3)
    $targetH = [int]($cropBmp.Height * 3)
    
    $hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($hd)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($cropBmp, 0, 0, $targetW, $targetH)
    $g.Dispose()
    $cropBmp.Dispose()
    
    # Crisp Sharpening (Unsharp Mask)
    $sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $amount = 0.50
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
    $sharp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $sharp.Dispose()
    Write-Host "Created HD image: $outPath ($targetW x $targetH)"
}

# Card 4 (Huella de Carbono e Hídrica): x in [30, 260] (w=231), y in [20, 335] (h=315)
$c4 = $src.Clone((New-Object System.Drawing.Rectangle 30, 20, 231, 315), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateHdCrisp $c4 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-4.png"

# Card 5 (Trámites ambientales): x in [314, 545] (w=232), y in [20, 335] (h=315)
$c5 = $src.Clone((New-Object System.Drawing.Rectangle 314, 20, 232, 315), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateHdCrisp $c5 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-5.png"

# Circular Icons:
# Icon 4 center around (145, 348) on src:
$icon4 = $src.Clone((New-Object System.Drawing.Rectangle 115, 318, 60, 60), $src.PixelFormat)
$icon4.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-icon-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon4.Dispose()

# Icon 5 center around (430, 348) on src:
$icon5 = $src.Clone((New-Object System.Drawing.Rectangle 400, 318, 60, 60), $src.PixelFormat)
$icon5.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-icon-5.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon5.Dispose()

$src.Dispose()
Write-Host "Created new SGA cards 4 & 5!"
