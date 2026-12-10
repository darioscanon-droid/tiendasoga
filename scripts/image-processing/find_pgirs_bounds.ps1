Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Check x borders at y = 150
# Card 1:
for ($x = 0; $x -lt 50; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "C1 start: $x"
        break
    }
}
for ($x = 250; $x -lt 320; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "C1 end: $x"
        break
    }
}

# Card 2:
for ($x = 280; $x -lt 340; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "C2 start: $x"
        break
    }
}
for ($x = 540; $x -lt 620; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "C2 end: $x"
        break
    }
}

# Card 3:
for ($x = 560; $x -lt 630; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "C3 start: $x"
        break
    }
}
for ($x = 800; $x -lt $img.Width; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "C3 end: $x"
        break
    }
}

$img.Dispose()
