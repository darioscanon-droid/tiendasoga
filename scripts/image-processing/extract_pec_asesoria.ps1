Add-Type -AssemblyName System.Drawing

$img2 = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795631027623_7d7e4aa0.png")
$img3 = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795631046428_1040411a.png")

function CropAndEnhance($srcBmp, $rect, $badgeCenter, $badgeRadius, $outPath) {
    # 1. Clone sub-image
    $crop = $srcBmp.Clone($rect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    
    # 2. Inpaint badge area if badgeCenter is provided
    if ($badgeCenter -ne $null) {
        $bx = $badgeCenter.X - $rect.X
        $by = $badgeCenter.Y - $rect.Y
        $r = $badgeRadius
        
        # Inpaint with bilateral/nearest neighbor interpolation from surrounding pixels
        for ($py = [Math]::Max(0, $by - $r); $py -lt [Math]::Min($crop.Height, $by + $r + 1); $py++) {
            for ($px = [Math]::Max(0, $bx - $r); $px -lt [Math]::Min($crop.Width, $bx + $r + 1); $px++) {
                $dist = [Math]::Sqrt(($px - $bx)*($px - $bx) + ($py - $by)*($py - $by))
                if ($dist -le $r) {
                    # Take sample from top/left/right border of badge
                    $topY = [Math]::Max(0, $by - $r - 1)
                    $cTop = $crop.GetPixel($px, $topY)
                    $cLeft = $crop.GetPixel([Math]::Max(0, $bx - $r - 1), $py)
                    $cRight = $crop.GetPixel([Math]::Min($crop.Width - 1, $bx + $r + 1), $py)
                    
                    # Weight by distance
                    $avgR = [int](($cTop.R * 2 + $cLeft.R + $cRight.R) / 4)
                    $avgG = [int](($cTop.G * 2 + $cLeft.G + $cRight.G) / 4)
                    $avgB = [int](($cTop.B * 2 + $cLeft.B + $cRight.B) / 4)
                    $crop.SetPixel($px, $py, [System.Drawing.Color]::FromArgb(255, $avgR, $avgG, $avgB))
                }
            }
        }
    }
    
    # 3. High quality 2x upscale using Bicubic + Unsharp Mask for ultra-crisp HD
    $targetW = $crop.Width * 2
    $targetH = $crop.Height * 2
    $hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($hd)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    
    $g.DrawImage($crop, 0, 0, $targetW, $targetH)
    $g.Dispose()
    $crop.Dispose()
    
    # 4. Apply Crisp Sharpening (Unsharp Mask filter)
    $finalBmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 1; $y -lt $targetH - 1; $y++) {
        for ($x = 1; $x -lt $targetW - 1; $x++) {
            $c = $hd.GetPixel($x, $y)
            $cTop = $hd.GetPixel($x, $y - 1)
            $cBot = $hd.GetPixel($x, $y + 1)
            $cLeft = $hd.GetPixel($x - 1, $y)
            $cRight = $hd.GetPixel($x + 1, $y)
            
            # Laplacian kernel [0, -1, 0; -1, 5, -1; 0, -1, 0] with mild blend (amount = 0.35)
            $amount = 0.30
            $nR = [Math]::Min(255, [Math]::Max(0, [int]($c.R + $amount * (4 * $c.R - $cTop.R - $cBot.R - $cLeft.R - $cRight.R))))
            $nG = [Math]::Min(255, [Math]::Max(0, [int]($c.G + $amount * (4 * $c.G - $cTop.G - $cBot.G - $cLeft.G - $cRight.G))))
            $nB = [Math]::Min(255, [Math]::Max(0, [int]($c.B + $amount * (4 * $c.B - $cTop.B - $cBot.B - $cLeft.B - $cRight.B))))
            
            $finalBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $nR, $nG, $nB))
        }
    }
    
    # Copy borders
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
    Write-Host "Created HD crisp image at: $outPath ($targetW x $targetH)"
}

# Card 1: x in [25, 230], y in [17, 335] (W=206, H=318)
CropAndEnhance $img2 (New-Object System.Drawing.Rectangle 25, 17, 206, 318) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-1.png"

# Card 2: x in [278, 484], y in [17, 310] (W=207, H=293)
CropAndEnhance $img2 (New-Object System.Drawing.Rectangle 278, 17, 207, 293) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-2.png"

# Card 3: x in [532, 737], y in [17, 330] (W=206, H=313)
CropAndEnhance $img2 (New-Object System.Drawing.Rectangle 532, 17, 206, 313) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-3.png"

# Card 4: x in [69, 274], y in [18, 315] (W=206, H=297)
CropAndEnhance $img3 (New-Object System.Drawing.Rectangle 69, 18, 206, 297) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-4.png"

# Card 5: x in [322, 528], y in [18, 315] (W=207, H=297)
CropAndEnhance $img3 (New-Object System.Drawing.Rectangle 322, 18, 207, 297) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-5.png"

# Card 6: x in [576, 781], y in [18, 315] (W=206, H=297)
CropAndEnhance $img3 (New-Object System.Drawing.Rectangle 576, 18, 206, 297) $null 0 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-6.png"

# Also crop icons 1 to 6 in crisp resolution:
# Icon 1: from img2, center around (143, 370), radius 34 -> rect (109, 336, 68, 68)
$icon1 = $img2.Clone((New-Object System.Drawing.Rectangle 109, 336, 68, 68), $img2.PixelFormat)
$icon1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon1.Dispose()

# Icon 2: (352, 294, 59, 59) -> let's take (348, 290, 68, 68)
$icon2 = $img2.Clone((New-Object System.Drawing.Rectangle 348, 290, 68, 68), $img2.PixelFormat)
$icon2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon2.Dispose()

# Icon 3: (605, 331, 59, 59) -> (601, 327, 68, 68)
$icon3 = $img2.Clone((New-Object System.Drawing.Rectangle 601, 327, 68, 68), $img2.PixelFormat)
$icon3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon3.Dispose()

# Icon 4: img3 (143, 309, 59, 59) -> (139, 305, 68, 68)
$icon4 = $img3.Clone((New-Object System.Drawing.Rectangle 139, 305, 68, 68), $img3.PixelFormat)
$icon4.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon4.Dispose()

# Icon 5: img3 around center 425, 335 -> (391, 301, 68, 68)
$icon5 = $img3.Clone((New-Object System.Drawing.Rectangle 391, 301, 68, 68), $img3.PixelFormat)
$icon5.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-5.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon5.Dispose()

# Icon 6: img3 around center 679, 335 -> (645, 301, 68, 68)
$icon6 = $img3.Clone((New-Object System.Drawing.Rectangle 645, 301, 68, 68), $img3.PixelFormat)
$icon6.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pec-asesoria-icon-6.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon6.Dispose()

$img2.Dispose()
$img3.Dispose()
Write-Host "All photos and icons extracted successfully!"
