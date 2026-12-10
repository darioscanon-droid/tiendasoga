Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621507892_6186a4e3.png")

# Let's check card borders:
# Card 1 image starts at x=48, y=28, w=205, h=333
# Card 2 image:
for ($x = 270; $x -lt 340; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 2 true start x=$x"
        break
    }
}
for ($x = 450; $x -lt 550; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 2 true end x=$x"
        break
    }
}

# Card 3 image:
for ($x = 510; $x -lt 600; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 3 true start x=$x"
        break
    }
}
for ($x = 700; $x -lt 768; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 3 true end x=$x"
        break
    }
}

$img.Dispose()
