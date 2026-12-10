Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Icon 1 center (123, 415), size 44x44 -> rect (101, 393, 44, 44)
$i1 = $src.Clone((New-Object System.Drawing.Rectangle 101, 393, 44, 44), $src.PixelFormat)
$i1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-icon-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i1.Dispose()

# Icon 2 center (385, 338), size 44x44 -> rect (363, 316, 44, 44)
$i2 = $src.Clone((New-Object System.Drawing.Rectangle 363, 316, 44, 44), $src.PixelFormat)
$i2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-icon-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i2.Dispose()

# Icon 3 center (642, 345), size 44x44 -> rect (620, 323, 44, 44)
$i3 = $src.Clone((New-Object System.Drawing.Rectangle 620, 323, 44, 44), $src.PixelFormat)
$i3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-icon-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i3.Dispose()

$src.Dispose()
Write-Host "Icons extracted with exact centering!"
