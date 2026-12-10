Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795637371136_bba55f70.png")

# Card bounds:
# Left = 65, Top = 0, Width = 370, Height = 545.
# Let's create an RGBA image where outside the oval is 100% transparent:
$w = 370
$h = 545
$cx = $w / 2.0
$cy = $h / 2.0
$rx = $w / 2.0
$ry = $h / 2.0

$targetW = $w * 2
$targetH = $h * 2
$tCx = $targetW / 2.0
$tCy = $targetH / 2.0
$tRx = $targetW / 2.0
$tRy = $targetH / 2.0

$crop = $src.Clone((New-Object System.Drawing.Rectangle 65, 0, $w, $h), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

$hd = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($hd)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g.DrawImage($crop, 0, 0, $targetW, $targetH)
$g.Dispose()
$crop.Dispose()

# Mask with clean alpha feathering:
$final = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y = 0; $y -lt $targetH; $y++) {
    for ($x = 0; $x -lt $targetW; $x++) {
        $nx = ($x - $tCx) / $tRx
        $ny = ($y - $tCy) / $tRy
        $dist = $nx*$nx + $ny*$ny
        
        $c = $hd.GetPixel($x, $y)
        if ($dist -gt 1.0) {
            # Outside oval: pure transparent
            $final.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        } elseif ($dist -gt 0.98) {
            # Antialiased soft edge
            $alpha = [int](255 * (1.0 - ($dist - 0.98) / 0.02))
            $final.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, $c.R, $c.G, $c.B))
        } else {
            $final.SetPixel($x, $y, $c)
        }
    }
}
$hd.Dispose()
$src.Dispose()

$final.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\sga-oval-specs-hd.png", [System.Drawing.Imaging.ImageFormat]::Png)
$final.Dispose()
Write-Host "Created antialiased transparent oval HD png!"
