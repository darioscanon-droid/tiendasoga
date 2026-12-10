Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795617263231_73acff3e.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Let's crop the green sprout/hand icon in top left:
# x: ~35 to 80, y: ~30 to 80
$rect = New-Object System.Drawing.Rectangle 35, 30, 48, 48
$crop = $img.Clone($rect, $img.PixelFormat)
$crop.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\icon-hand-leaf.png", [System.Drawing.Imaging.ImageFormat]::Png)
$crop.Dispose()

$img.Dispose()
Write-Output "Cropped icon-hand-leaf.png"
