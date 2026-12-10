Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Badge 1: [82, 268] (W=187), Y in [389, 441] (H=53)
$b1 = $src.Clone((New-Object System.Drawing.Rectangle 82, 389, 187, 53), $src.PixelFormat)
$b1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-native-badge-1.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b1.Dispose()

# Badge 2: [335, 521] (W=187), Y in [304, 371] (H=68)
$b2 = $src.Clone((New-Object System.Drawing.Rectangle 335, 304, 187, 68), $src.PixelFormat)
$b2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-native-badge-2.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b2.Dispose()

# Badge 3: [589, 774] (W=186), Y in [319, 371] (H=53)
$b3 = $src.Clone((New-Object System.Drawing.Rectangle 589, 319, 186, 53), $src.PixelFormat)
$b3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-native-badge-3.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b3.Dispose()

$src.Dispose()
Write-Host "Badges cropped directly from user image"
