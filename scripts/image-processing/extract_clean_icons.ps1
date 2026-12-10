Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Card 1 Badge: [82, 268] (W=187), Y in [389, 441] (H=53)
# The white circle is around X=110, Y=415.
# Let's crop the icon with transparent background around the circle:
function CropRoundIcon($centerX, $centerY, $radius, $outPath) {
    $size = $radius * 2
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    
    # Fill transparent
    $g.Clear([System.Drawing.Color]::Transparent)
    
    # Copy from src
    for ($y = 0; $y -lt $size; $y++) {
        for ($x = 0; $x -lt $size; $x++) {
            $dx = $x - $radius
            $dy = $y - $radius
            $dist = [Math]::Sqrt($dx*$dx + $dy*$dy)
            if ($dist -le $radius) {
                $srcX = [int]($centerX - $radius + $x)
                $srcY = [int]($centerY - $radius + $y)
                if ($srcX -ge 0 -and $srcX -lt $src.Width -and $srcY -ge 0 -and $srcY -lt $src.Height) {
                    $c = $src.GetPixel($srcX, $srcY)
                    $bmp.SetPixel($x, $y, $c)
                }
            }
        }
    }
    $g.Dispose()
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Saved circular icon to $outPath"
}

CropRoundIcon 110 415 22 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-clean-icon-1.png"
CropRoundIcon 395 338 22 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-clean-icon-2.png"
CropRoundIcon 685 345 22 "C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-clean-icon-3.png"

$src.Dispose()
