Add-Type -AssemblyName System.Drawing

# 1. Base image for Card 1 without green bottom text:
# From media_1795617263231_73acff3e.png, crop from (0,0) down to the bottom
$c1 = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795617263231_73acff3e.png")
$c1.Save("C:\Users\Drios\.gemini\antigravity\scratch\gardon-app\public\images\kit-solar-card-1-dark.png", [System.Drawing.Imaging.ImageFormat]::Png)
$c1.Dispose()

Write-Output "Card 1 dark saved"
