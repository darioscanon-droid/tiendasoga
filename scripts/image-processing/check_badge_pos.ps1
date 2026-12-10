Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Bitmap]::FromFile("C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795635972214_36ff13c3.png")

# Let's inspect Badge 1: starts at x=82 on Card 1.
# But Card 1 left is 36. So Badge 1 is inset from left by (82 - 36) = 46px!
# In Card 2: badge starts at 335. Card 2 left is 289. Inset from left is (335 - 289) = 46px!
# In Card 3: badge starts at 589. Card 3 left is 542. Inset from left is (589 - 542) = 47px!
# AND on the right, all 3 badges extend to the right edge of each card:
# Card 1 right is 268, badge ends at 268!
# Card 2 right is 521, badge ends at 521!
# Card 3 right is 774, badge ends at 774!
Write-Host "In the user image, ALL 3 BADGES ARE AT THE BOTTOM-RIGHT, NOT BOTTOM-LEFT!"
Write-Host "Badge extends to the right edge, with rounded top-left and left side starting at ~46px from card left!"
$src.Dispose()
