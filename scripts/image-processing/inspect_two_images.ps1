Add-Type -AssemblyName System.Drawing
$img1 = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621480767_c6d9d9d0.png")
$img2 = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621507892_6186a4e3.png")

Write-Output "Img1 size: $($img1.Width) x $($img1.Height)"
Write-Output "Img2 size: $($img2.Width) x $($img2.Height)"

$img1.Dispose()
$img2.Dispose()
