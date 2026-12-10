Add-Type -AssemblyName System.Drawing

$img2 = [System.Drawing.Image]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795637371136_bba55f70.png")

# Let's crop exactly as we did for PEC:
# In media_1795637371136_bba55f70.png, the oval bounding box is:
# X: from 65 to 434 (w = 370)
# Y: from 0 to 544 (h = 545)
# Crop rect:
$cropRect = New-Object System.Drawing.Rectangle(65, 0, 370, 545)

# Target: 750 x 1050 (exact same resolution and technique that produced the crystal clear PEC image!)
$b = New-Object System.Drawing.Bitmap(750, 1050)
$g = [System.Drawing.Graphics]::FromImage($b)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

$g.DrawImage($img2, [System.Drawing.Rectangle]::new(0, 0, 750, 1050), $cropRect, [System.Drawing.GraphicsUnit]::Pixel)

$b.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-oval-specs-hd.png", [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$b.Dispose()
$img2.Dispose()

Write-Host "SGA oval image saved in exact HD like PEC!"
