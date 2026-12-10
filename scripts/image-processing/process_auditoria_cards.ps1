Add-Type -AssemblyName System.Drawing

function UpscaleAndSharpen($srcImg, $outPath) {
    # 3x upscale for ultra-crisp resolution
    $targetW = $srcImg.Width * 3
    $targetH = $srcImg.Height * 3
    
    $hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($hd)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    
    $g.DrawImage($srcImg, 0, 0, $targetW, $targetH)
    $g.Dispose()
    
    # Sharpness enhancement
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
    Write-Host "Created HD image: $outPath ($targetW x $targetH)"
}

for ($i = 1; $i -le 3; $i++) {
    $src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-card-$i-raw.png")
    
    # Inpaint the bottom badge area so the photo extends cleanly behind the native green button
    # The badge starts around y = 405. Total height = 468.
    # We inpaint from y = 400 to 468
    for ($y = 400; $y -lt $src.Height; $y++) {
        for ($x = 20; $x -lt $src.Width; $x++) {
            $c = $src.GetPixel($x, $y)
            # check if inside badge (green, white icon, black text, or white border)
            $isBadge = ($c.G -gt 115 -and $c.G -gt $c.R * 1.2 -and $c.G -gt $c.B * 1.2) -or `
                       ($c.R -gt 230 -and $c.G -gt 230 -and $c.B -gt 230) -or `
                       ($c.R -lt 50 -and $c.G -lt 50 -and $c.B -lt 50) -or `
                       ($x -gt 25 -and $y -gt 410)
            if ($isBadge) {
                # Inpaint from row y=398 and col x=18
                $cTop = $src.GetPixel($x, 398)
                $cLeft = $src.GetPixel(18, $y)
                $wY = ($y - 398.0) / 70.0
                $nR = [int]($cTop.R * (1.0 - $wY * 0.25) + $cLeft.R * ($wY * 0.25))
                $nG = [int]($cTop.G * (1.0 - $wY * 0.25) + $cLeft.G * ($wY * 0.25))
                $nB = [int]($cTop.B * (1.0 - $wY * 0.25) + $cLeft.B * ($wY * 0.25))
                $src.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, [Math]::Min(255, $nR), [Math]::Min(255, $nG), [Math]::Min(255, $nB)))
            }
        }
    }
    
    UpscaleAndSharpen $src "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\auditoria-service-$i.png"
    $src.Dispose()
}
