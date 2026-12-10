Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795622022405_809360bc.png")

$y = 28
$h = 330
$w = 205

# Photo 1: x = 50
$p1 = $img.Clone((New-Object System.Drawing.Rectangle 50, $y, $w, $h), $img.PixelFormat)
$p1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p1.Dispose()

# Photo 2: x = 303
$p2 = $img.Clone((New-Object System.Drawing.Rectangle 303, $y, $w, $h), $img.PixelFormat)
$p2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-5.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p2.Dispose()

# Photo 3: x = 556
$p3 = $img.Clone((New-Object System.Drawing.Rectangle 556, $y, $w, $h), $img.PixelFormat)
$p3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-service-6.png", [System.Drawing.Imaging.ImageFormat]::Png)
$p3.Dispose()

# Circular icons:
$i1 = $img.Clone((New-Object System.Drawing.Rectangle 118, 330, 68, 68), $img.PixelFormat)
$i1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i1.Dispose()

$i2 = $img.Clone((New-Object System.Drawing.Rectangle 371, 330, 68, 68), $img.PixelFormat)
$i2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-5.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i2.Dispose()

$i3 = $img.Clone((New-Object System.Drawing.Rectangle 624, 330, 68, 68), $img.PixelFormat)
$i3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\asesoria-icon-6.png", [System.Drawing.Imaging.ImageFormat]::Png)
$i3.Dispose()

$img.Dispose()
Write-Output "Successfully cropped row 2 photos 4, 5, 6 and icons"
