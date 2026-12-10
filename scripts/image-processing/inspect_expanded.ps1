Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795617263231_73acff3e.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Size: $($img.Width) x $($img.Height)"
$img.Dispose()
