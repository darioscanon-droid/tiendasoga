Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Size: $($img.Width) x $($img.Height)"

# Let's inspect x bounds of the 3 cards:
# Card 1 (left)
for ($x = 0; $x -lt 100; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Card 1 start = $x"
        break
    }
}
for ($x = 100; $x -lt 350; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Card 1 end = $x"
        break
    }
}

# Card 2 (middle)
for ($x = 280; $x -lt 400; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Card 2 start = $x"
        break
    }
}
for ($x = 400; $x -lt 600; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Card 2 end = $x"
        break
    }
}

# Card 3 (right)
for ($x = 550; $x -lt 700; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Card 3 start = $x"
        break
    }
}
for ($x = 700; $x -lt $img.Width; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Card 3 end = $x"
        break
    }
}

# Top and Bottom
for ($y = 0; $y -lt 100; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Top y = $y"
        break
    }
}
for ($y = $img.Height - 1; $y -gt ($img.Height - 100); $y--) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Bottom y = $y"
        break
    }
}

$img.Dispose()
