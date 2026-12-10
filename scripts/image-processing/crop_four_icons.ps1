Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621216983_f81bbb54.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Let's crop the 4 icons with transparent backgrounds or crisp PNGs:
# Icon 1: Smartphone with check and hand
# Icon 2: Expert operator with hat
# Icon 3: Clipboard checklist with shield & pen
# Icon 4: Sostenibilidad empresarial team with stars

$icon1 = $img.Clone((New-Object System.Drawing.Rectangle 110, 50, 60, 60), $img.PixelFormat)
$icon1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\icon-card-escribenos.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon1.Dispose()

$icon2 = $img.Clone((New-Object System.Drawing.Rectangle 340, 50, 60, 60), $img.PixelFormat)
$icon2.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\icon-card-expertos.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon2.Dispose()

$icon3 = $img.Clone((New-Object System.Drawing.Rectangle 565, 50, 60, 60), $img.PixelFormat)
$icon3.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\icon-card-herramientas.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon3.Dispose()

$icon4 = $img.Clone((New-Object System.Drawing.Rectangle 790, 50, 60, 60), $img.PixelFormat)
$icon4.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\icon-card-sostenibilidad.png", [System.Drawing.Imaging.ImageFormat]::Png)
$icon4.Dispose()

$img.Dispose()
Write-Output "Cropped 4 feature icons successfully"
