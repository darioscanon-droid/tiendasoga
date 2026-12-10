Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619262019_79814911.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Bottom of left image:
for ($y = $img.Height - 1; $y -gt 350; $y--) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Left image y end = $y"
        break
    }
}

# Crop left image:
# x: 41 to 326 -> w = 285
# y: 113 to yEnd
$yEnd = 537
for ($y = $img.Height - 1; $y -gt 350; $y--) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        $yEnd = $y
        break
    }
}

$h = $yEnd - 113
$cropLeft = $img.Clone((New-Object System.Drawing.Rectangle 41, 113, 285, $h), $img.PixelFormat)
$cropLeft.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pgirs-ingeniero-planta.png", [System.Drawing.Imaging.ImageFormat]::Png)
$cropLeft.Dispose()

# Crop Harvey Cano signature if possible:
# x: ~460 to 570, y: ~430 to 490
$cropSig = $img.Clone((New-Object System.Drawing.Rectangle 460, 430, 110, 60), $img.PixelFormat)
$cropSig.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\harvey-cano-signature.png", [System.Drawing.Imaging.ImageFormat]::Png)
$cropSig.Dispose()

$img.Dispose()
Write-Output "Cropped pgirs-ingeniero-planta.png and harvey-cano-signature.png"
