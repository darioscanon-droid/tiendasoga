Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Let's inspect the 3 original cards in media_1795635972214_36ff13c3.png:
# Card 1: x in [36, 268] (W=233), y in [24, 441] (H=418).
# Notice Card 1 has the green button "Identificación de Aspectos e Impactos" inside the uploaded image!
# Card 2 has the green button "Interpretación y Cumplimiento Normativo" inside the uploaded image!
# Card 3 has the green button "Auditoría Interna" inside the uploaded image!

# Let's crop each card with its exact full boundary:
function EnhanceCard($cropBmp, $outPath) {
    $targetW = $cropBmp.Width * 2
    $targetH = $cropBmp.Height * 2
    $hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($hd)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($cropBmp, 0, 0, $targetW, $targetH)
    $g.Dispose()
    $cropBmp.Dispose()
    
    # Sharpness
    $finalBmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $amount = 0.35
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
    $finalBmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $finalBmp.Dispose()
    Write-Host "Created $outPath"
}

# Card 1 full with badge:
$c1 = $src.Clone((New-Object System.Drawing.Rectangle 36, 24, 233, 417), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
EnhanceCard $c1 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-card-full-1.png"

# Card 2 full with badge:
$c2 = $src.Clone((New-Object System.Drawing.Rectangle 289, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
EnhanceCard $c2 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-card-full-2.png"

# Card 3 full with badge:
$c3 = $src.Clone((New-Object System.Drawing.Rectangle 542, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
EnhanceCard $c3 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-card-full-3.png"

$src.Dispose()
