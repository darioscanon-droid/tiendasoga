Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621507892_6186a4e3.png")

# Photo 1: x = 48, y = 28, w = (253 - 48 = 205), h = 333
$p1 = $img.Clone((New-Object System.Drawing.Rectangle 48, 28, 205, 333), $img.PixelFormat)
$p1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p1.Dispose()

# Photo 2: x = 296, y = 28, w = 205, h = 333
$p2 = $img.Clone((New-Object System.Drawing.Rectangle 296, 28, 205, 333), $img.PixelFormat)
$p2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p2.Dispose()

# Photo 3: x = 544, y = 28, w = 205, h = 333
$p3 = $img.Clone((New-Object System.Drawing.Rectangle 544, 28, 205, 333), $img.PixelFormat)
$p3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p3.Dispose()

# Also crop icons for each:
# Icon 1: green circle around y = 330 to 395, x = 115 to 185
$icon1 = $img.Clone((New-Object System.Drawing.Rectangle 113, 332, 68, 68), $img.PixelFormat)
$icon1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon1.Dispose()

$icon2 = $img.Clone((New-Object System.Drawing.Rectangle 364, 332, 68, 68), $img.PixelFormat)
$icon2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon2.Dispose()

$icon3 = $img.Clone((New-Object System.Drawing.Rectangle 613, 332, 68, 68), $img.PixelFormat)
$icon3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon3.Dispose()

$img.Dispose()
Write-Output "Successfully cropped 3 photos and 3 circular icons"
