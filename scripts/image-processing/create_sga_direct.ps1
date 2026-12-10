Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Let's inspect the 3 original cards in the uploaded image:
# Notice in Card 1: x in [36, 268] (W=233), y in [24, 441] (H=417).
# In Card 2: x in [289, 521] (W=233), y in [24, 371] (H=347).
# In Card 3: x in [542, 774] (W=233), y in [24, 371] (H=347).

# Let's generate 3x super-sharp cards of the direct original cards:
function CreateSuperSharp($crop, $outPath) {
    $targetW = [int]($crop.Width * 3)
    $targetH = [int]($crop.Height * 3)
    
    $hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($hd)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($crop, 0, 0, $targetW, $targetH)
    $g.Dispose()
    $crop.Dispose()
    
    # Adaptive edge sharpening
    $sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $amount = 0.60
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
    Write-Host "Created super sharp: $outPath ($targetW x $targetH)"
}

$c1 = $src.Clone((New-Object System.Drawing.Rectangle 36, 24, 233, 417), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperSharp $c1 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-direct-card-1.png"

$c2 = $src.Clone((New-Object System.Drawing.Rectangle 289, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperSharp $c2 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-direct-card-2.png"

$c3 = $src.Clone((New-Object System.Drawing.Rectangle 542, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperSharp $c3 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-direct-card-3.png"

$src.Dispose()
