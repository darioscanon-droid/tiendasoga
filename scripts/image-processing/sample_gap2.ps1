Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Check between C2 and C3 gap at y=100
for ($x = 550; $x -lt 610; $x++) {
    $c = $img.GetPixel($x, 100)
    if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) {
        Write-Output "Gap 2-3 white at x=$x"
    }
}

# Check right edge of C3 at y=100
for ($x = 800; $x -lt $img.Width; $x++) {
    $c = $img.GetPixel($x, 100)
    if ($c.R -gt 250 -and $c.G -gt 250 -and $c.B -gt 250) {
        Write-Output "C3 end white at x=$x"
        break
    }
}

$img.Dispose()
