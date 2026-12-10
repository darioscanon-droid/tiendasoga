Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795638214263_126c456d.png")

# Let's crop the 3 pure images without badge:
# Card 1: x in [48, 278] (W=231), y in [37, 335] (H=298).
# Card 2: x in [332, 563] (W=232), y in [22, 335] (H=313).
# Card 3: x in [617, 848] (W=232), y in [22, 335] (H=313).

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

$c1 = $src.Clone((New-Object System.Drawing.Rectangle 48, 37, 231, 298), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateHdCrisp $c1 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-1.png"

$c2 = $src.Clone((New-Object System.Drawing.Rectangle 332, 22, 232, 313), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateHdCrisp $c2 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-2.png"

$c3 = $src.Clone((New-Object System.Drawing.Rectangle 617, 22, 232, 313), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
CreateHdCrisp $c3 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-3.png"

# Extract circular icons 1, 2, 3:
# Icon 1 center around (177, 368) on src:
$icon1 = $src.Clone((New-Object System.Drawing.Rectangle 147, 338, 60, 60), $src.PixelFormat)
$icon1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-icon-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon1.Dispose()

# Icon 2 center around (492, 350) on src:
$icon2 = $src.Clone((New-Object System.Drawing.Rectangle 462, 320, 60, 60), $src.PixelFormat)
$icon2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-icon-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon2.Dispose()

# Icon 3 center around (808, 350) on src:
$icon3 = $src.Clone((New-Object System.Drawing.Rectangle 778, 320, 60, 60), $src.PixelFormat)
$icon3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-asesoria-icon-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon3.Dispose()

$src.Dispose()
Write-Host "All SGA asesoría assets successfully created!"
