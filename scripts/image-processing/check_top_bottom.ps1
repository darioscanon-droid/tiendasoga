Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Check top y:
for ($y = 0; $y -lt 50; $y++) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Top y = $y"
        break
    }
}
# Check bottom y:
for ($y = $img.Height - 1; $y -gt ($img.Height - 50); $y--) {
    $c = $img.GetPixel(150, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Bottom y = $y"
        break
    }
}

$img.Dispose()
