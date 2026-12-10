Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619262019_79814911.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Size: $($img.Width) x $($img.Height)"

# Let's crop the left composition image (engineer with PPE, circular economy diagram, waste management and recycling plant):
# Find bounding box for left image:
# x: from ~50 to ~405 (w ~ 355)
# y: from ~165 to ~780 (h ~ 615)

# Detect x start and end:
for ($x = 0; $x -lt 100; $x++) {
    $c = $img.GetPixel($x, 400)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Left image x start = $x"
        break
    }
}
for ($x = 250; $x -lt 450; $x++) {
    $c = $img.GetPixel($x, 400)
    if ($c.R -gt 245 -and $c.G -gt 245 -and $c.B -gt 245) {
        Write-Output "Left image x end = $x"
        break
    }
}

# Detect y start and end:
for ($y = 100; $y -lt 250; $y++) {
    $c = $img.GetPixel(200, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Left image y start = $y"
        break
    }
}
for ($y = $img.Height - 1; $y -gt 600; $y--) {
    $c = $img.GetPixel(200, $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "Left image y end = $y"
        break
    }
}

$img.Dispose()
