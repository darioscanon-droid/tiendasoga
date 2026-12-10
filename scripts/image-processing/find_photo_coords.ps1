Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621507892_6186a4e3.png")

# Let's crop the 3 photos from media_1795621507892_6186a4e3.png:
# Photo 1: Junta directiva / reunión con pantalla de KPI Tablero de Control PGIRS
# Photo 2: Lobby corporativo moderno con pantalla Sistema de Gestión Ambiental
# Photo 3: Planta de separación y reciclaje con operario SOGA e inspector en banda

# Photo 1 bounds:
# x: ~60 to ~329 (w ~ 269)
# y: ~52 to ~396 (h ~ 344)

for ($x = 0; $x -lt 80; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 1 x start = $x"
        break
    }
}
for ($x = 250; $x -lt 360; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 1 x end = $x"
        break
    }
}

# Photo 2 bounds:
for ($x = 340; $x -lt 420; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 2 x start = $x"
        break
    }
}
for ($x = 550; $x -lt 680; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 2 x end = $x"
        break
    }
}

# Photo 3 bounds:
for ($x = 680; $x -lt 740; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 3 x start = $x"
        break
    }
}
for ($x = 740; $x -lt $img.Width; $x++) {
    $c = $img.GetPixel($x, 200)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 3 x end = $x"
        break
    }
}

# Top and Bottom of photo 1:
for ($y = 20; $y -lt 80; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Photo 1 top y = $y"
        break
    }
}
for ($y = 350; $y -lt 450; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Photo 1 bottom y = $y"
        break
    }
}

$img.Dispose()
