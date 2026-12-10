Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Drios\.gemini\antigravity\brain\c2c6c04e-a0c0-4b5b-b5fc-ee3a4183aab6\.user_uploaded\media_1795621216983_f81bbb54.png"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Size: $($img.Width) x $($img.Height)"

# 4 cards in this image:
# Width: 1024, Height: 350-ish
# Let's crop the 4 icons with their green colors:
# Card 1 icon: smartphone with check & hand tap
# Card 2 icon: expert worker / gardener with hat
# Card 3 icon: clipboard with shield & pen
# Card 4 icon: team / people with stars underneath

# Also each card has a distinct rounded shape:
# top-left rounded, top-right sharp/straight, bottom-right curved, bottom-left straight!
# Or curved corners: rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]

# Let's crop the 4 cards individually so they can also be used as crisp images or extract icons
# Card 1: x ~ 80 to 280
# Card 2: x ~ 310 to 510
# Card 3: x ~ 540 to 740
# Card 4: x ~ 770 to 970

$img.Dispose()
