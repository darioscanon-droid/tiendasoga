Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

$top = 22
$h = 490 - 22 # 468

# Card 1: x = 22 to 284 -> w = 263
$rect1 = New-Object System.Drawing.Rectangle 22, $top, 263, $h
$c1 = $img.Clone($rect1, $img.PixelFormat)
$c1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pgirs-card-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$c1.Dispose()

# Card 2: x = 307 to 569 -> w = 263
$rect2 = New-Object System.Drawing.Rectangle 307, $top, 263, $h
$c2 = $img.Clone($rect2, $img.PixelFormat)
$c2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pgirs-card-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$c2.Dispose()

# Card 3: x = 592 to 854 -> w = 263
$rect3 = New-Object System.Drawing.Rectangle 592, $top, 263, $h
$c3 = $img.Clone($rect3, $img.PixelFormat)
$c3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\pgirs-card-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$c3.Dispose()

$img.Dispose()
Write-Output "Successfully cropped pgirs-card-1, 2, 3 (263 x 468)"
