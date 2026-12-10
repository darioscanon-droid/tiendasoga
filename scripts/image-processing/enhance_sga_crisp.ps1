Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# High-fidelity 3x Upscaling + Advanced Sharpening
function Enhance3X($cropBmp, $outPath, $amount) {
    # 3x enlargement: 233px -> 700px! (Perfect crisp retina resolution)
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
    
    # 2-Pass Smart Unsharp Mask:
    # Pass 1: Fine edge contrast sharpening (amount ~ 0.55)
    $sharpBmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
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
            $sharpBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $nR, $nG, $nB))
        }
    }
    
    # Copy edges
    for ($x = 0; $x -lt $targetW; $x++) {
        $sharpBmp.SetPixel($x, 0, $hd.GetPixel($x, 0))
        $sharpBmp.SetPixel($x, $targetH - 1, $hd.GetPixel($x, $targetH - 1))
    }
    for ($y = 0; $y -lt $targetH; $y++) {
        $sharpBmp.SetPixel(0, $y, $hd.GetPixel(0, $y))
        $sharpBmp.SetPixel($targetW - 1, $y, $hd.GetPixel($targetW - 1, $y))
    }
    $hd.Dispose()
    
    $sharpBmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $sharpBmp.Dispose()
    Write-Host "Created HD Sharp 3X: $outPath ($targetW x $targetH)"
}

# --- CARD 1 ---
# Card 1: x in [36, 268] (W=233). From y=24 to y=388 (H=364).
$c1 = $src.Clone((New-Object System.Drawing.Rectangle 36, 24, 233, 364), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
Enhance3X $c1 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-service-1.png" 0.65

# --- CARD 2 ---
# Card 2: x in [289, 521] (W=233), y in [24, 371] (H=347).
$c2 = $src.Clone((New-Object System.Drawing.Rectangle 289, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 278; $y -lt 347; $y++) {
    for ($x = 45; $x -lt 233; $x++) {
        $orig = $c2.GetPixel($x, $y)
        $isBadge = ($orig.G -gt 130 -and $orig.R -lt 100 -and $orig.B -lt 100) -or ($orig.R -gt 240 -and $orig.G -gt 240 -and $orig.B -gt 240) -or ($orig.R -lt 40 -and $orig.G -lt 40 -and $orig.B -lt 40)
        if ($isBadge -or ($x -gt 50 -and $y -gt 283)) {
            $cTop = $c2.GetPixel($x, 276)
            $cLeft = $c2.GetPixel(42, $y)
            $wY = ($y - 276) / 71.0
            $nR = [int]($cTop.R * (1.0 - $wY * 0.3) + $cLeft.R * ($wY * 0.3))
            $nG = [int]($cTop.G * (1.0 - $wY * 0.3) + $cLeft.G * ($wY * 0.3))
            $nB = [int]($cTop.B * (1.0 - $wY * 0.3) + $cLeft.B * ($wY * 0.3))
            $c2.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, [Math]::Min(255, $nR), [Math]::Min(255, $nG), [Math]::Min(255, $nB)))
        }
    }
}
Enhance3X $c2 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-service-2.png" 0.65

# --- CARD 3 ---
# Card 3: x in [542, 774] (W=233), y in [24, 371] (H=347).
$c3 = $src.Clone((New-Object System.Drawing.Rectangle 542, 24, 233, 347), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 292; $y -lt 347; $y++) {
    for ($x = 46; $x -lt 233; $x++) {
        $orig = $c3.GetPixel($x, $y)
        $isBadge = ($orig.G -gt 130 -and $orig.R -lt 100 -and $orig.B -lt 100) -or ($orig.R -gt 240 -and $orig.G -gt 240 -and $orig.B -gt 240) -or ($orig.R -lt 40 -and $orig.G -lt 40 -and $orig.B -lt 40)
        if ($isBadge -or ($x -gt 50 -and $y -gt 298)) {
            $cTop = $c3.GetPixel($x, 290)
            $cLeft = $c3.GetPixel(43, $y)
            $wY = ($y - 290) / 57.0
            $nR = [int]($cTop.R * (1.0 - $wY * 0.3) + $cLeft.R * ($wY * 0.3))
            $nG = [int]($cTop.G * (1.0 - $wY * 0.3) + $cLeft.G * ($wY * 0.3))
            $nB = [int]($cTop.B * (1.0 - $wY * 0.3) + $cLeft.B * ($wY * 0.3))
            $c3.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, [Math]::Min(255, $nR), [Math]::Min(255, $nG), [Math]::Min(255, $nB)))
        }
    }
}
Enhance3X $c3 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-service-3.png" 0.65

$src.Dispose()
