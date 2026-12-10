Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795640256412_fb8d8ff9.png")

# Let's inspect Card 1 (Huella de Carbono e Hídrica):
# Card 1 x in [30, 260] (width = 231)
# Card 2 (Trámites ambientales): x in [314, 545] (width = 232)

# Check top and bottom of photo 1:
for ($y = 20; $y -lt 70; $y++) {
    $c = $src.GetPixel(140, $y)
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { Write-Host "Card 1 photo starts y=$y"; break }
}
for ($y = 350; $y -lt 400; $y++) {
    $c = $src.GetPixel(50, $y)
    if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) { Write-Host "Card 1 photo ends y=$($y-1)"; break }
}

# Check top and bottom of photo 2:
for ($y = 20; $y -lt 70; $y++) {
    $c = $src.GetPixel(430, $y)
    if ($c.R -lt 250 -or $c.G -lt 250 -or $c.B -lt 250) { Write-Host "Card 2 photo starts y=$y"; break }
}
for ($y = 350; $y -lt 400; $y++) {
    $c = $src.GetPixel(330, $y)
    if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) { Write-Host "Card 2 photo ends y=$($y-1)"; break }
}

$src.Dispose()
