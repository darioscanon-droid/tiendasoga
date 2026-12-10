Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795619006263_849f33ba.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Check between C1 and C2 gap at y=100
for ($x = 270; $x -lt 320; $x++) {
    $c = $img.GetPixel($x, 100)
    Write-Output "x=$x : R=$($c.R), G=$($c.G), B=$($c.B)"
}

$img.Dispose()
