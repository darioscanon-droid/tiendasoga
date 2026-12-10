Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795622022405_809360bc.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Size: $($img.Width) x $($img.Height)"

# This image has 3 cards:
# Card 4: Gestión de Residuos Peligrosos
#   Sub: "🛠️ Diseño de rutas de evacuación y protocolos de seguridad para sustancias químicas o biológicas."
#   Image: Training on canecas / bins (reciclaje, peligrosos, orgánicos) and waste hierarchy pyramid poster
# Card 5: Reportes de Sostenibilidad
#   Sub: "♻️ Cálculo de indicadores (huella de carbono asociada a residuos y tasas de desvío de vertederos)."
#   Image: Field demonstration with SOGA Industria Verde banner, bio-absorbent spill pit and green helmet technicians
# Card 6: Outsourcing Ambiental
#   Sub: "🌱 Gestión interna directa y supervisión del personal de limpieza y mantenimiento."
#   Image: Environmental management training with whiteboard "Cerrando el ciclo PHVA" and audit folders

# Let's crop photos:
# Photo 1: x = 58, y = 28, w = 222, h = 368
# Photo 2: x = 330, y = 28, w = 222, h = 368
# Photo 3: x = 603, y = 28, w = 222, h = 368

$img.Dispose()
