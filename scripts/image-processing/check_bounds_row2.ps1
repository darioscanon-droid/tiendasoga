Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795622022405_809360bc.png")

# Photo 1 start and end
for ($x = 20; $x -lt 80; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 1 x start = $x"
        break
    }
}
for ($x = 200; $x -lt 300; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 1 x end = $x"
        break
    }
}

# Photo 2 start and end
for ($x = 260; $x -lt 340; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 2 x start = $x"
        break
    }
}
for ($x = 480; $x -lt 580; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 2 x end = $x"
        break
    }
}

# Photo 3 start and end
for ($x = 520; $x -lt 620; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 3 x start = $x"
        break
    }
}
for ($x = 720; $x -lt $img.Width; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 3 x end = $x"
        break
    }
}

# Photo top and bottom:
for ($y = 10; $y -lt 60; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo top y = $y"
        break
    }
}
for ($y = 330; $y -lt 420; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo bottom y = $y"
        break
    }
}

$img.Dispose()
