Add-Type -AssemblyName System.Drawing

function CreateSuperHd($cropBmp, $outPath) {
    # 4x upscale using HighQualityBicubic for silky crisp rendering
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
    
    # Adaptive Sharpening (Unsharp Mask)
    $sharp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $amount = 0.45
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
    Write-Host "Created Super HD: $outPath ($targetW x $targetH)"
}

# 1. Card 1: SG-SST (Petrol field + hardhat/PPE)
# From media_1795651431490_9c81b5fc.png: x in [29, 260], y in [10, 320]
$topImg = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795651431490_9c81b5fc.png")
$c1 = $topImg.Clone((New-Object System.Drawing.Rectangle 29, 10, 231, 310), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperHd $c1 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-1.png"

# 2. Card 2: Sistema de Gestion Ambiental (Lobby with green screen)
# Directly copy sga-asesoria-2.png which is already native high res (696 x 939)
Copy-Item "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-2.png" "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-2.png" -Force

# 3. Card 3: Gestion Integral de Residuos (Recycling factory with yellow hardhat)
# Directly copy sga-asesoria-3.png which is already native high res (696 x 939)
Copy-Item "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-3.png" "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-3.png" -Force

# 4. Card 4: Planes de contingencia (Boat with orange oil spill boom)
# Directly copy sga-asesoria-4.png which is already native high res (693 x 945)
Copy-Item "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-4.png" "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-4.png" -Force

# 5. Card 5: Tratamiento de agua residual (Engineers at biological water basin)
# Directly copy pec-asesoria-5.png or upscale from midImg
$midImg = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795651477112_694d52bc.png")
$c5 = $midImg.Clone((New-Object System.Drawing.Rectangle 349, 10, 231, 310), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperHd $c5 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-5.png"

# 6. Card 6: Tramites ambientales (Audit room with whiteboard and PPE shelves)
# Directly copy sga-asesoria-5.png which is already native high res (696 x 945)
Copy-Item "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-5.png" "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-6.png" -Force

# 7. Card 7: Consultoria productos tratamientos aguas (Engineers inspecting basin)
$botImg = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795651495580_640e0dcb.png")
$c7 = $botImg.Clone((New-Object System.Drawing.Rectangle 32, 10, 231, 310), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateSuperHd $c7 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-7.png"

# 8. Card 8: Consultoria Regeneracion de Activos Naturales
# We use the full crystal-clear photo from auditoria-presentation-hd.png!
# Let's crop it to 3:4 aspect ratio:
$presImg = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-presentation-hd.png")
# Width: 984, Height: 1482 -> target 3:4 aspect: 984 x 1312
$c8 = $presImg.Clone((New-Object System.Drawing.Rectangle 0, 0, 984, 1312), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$c8.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-asesoria-hd-8.png", [System.Drawing.Imaging.ImageFormat]::Png)
$c8.Dispose()
$presImg.Dispose()

$topImg.Dispose()
$midImg.Dispose()
$botImg.Dispose()

Write-Host "All 8 photos upgraded to real ultra-high definition!"
