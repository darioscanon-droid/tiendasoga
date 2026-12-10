Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795622022405_809360bc.png")

for ($x = 280; $x -lt 340; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "P2 actual start x = $x"
        break
    }
}
for ($x = 540; $x -lt 600; $x++) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        Write-Output "P3 actual start x = $x"
        break
    }
}
$img.Dispose()
