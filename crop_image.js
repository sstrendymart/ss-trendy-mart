import { Jimp } from 'jimp';

async function cropAndCleanLogo() {
  try {
    const image = await Jimp.read('src/assets/logo.jpeg');
    
    // 1. Crop exactly to the 360x360 box centered around the logo circle
    const cropX = 180;
    const cropY = 517;
    const cropW = 360;
    const cropH = 360;
    image.crop({ x: cropX, y: cropY, w: cropW, h: cropH });
    
    // 2. Get colors
    const borderColor = image.getPixelColor(180, 14); // Sample grey border line near top middle of crop
    const bgColor = image.getPixelColor(180, 270); // Sample inside beige cream
    const outerColor = image.getPixelColor(10, 10); // Sample outside white background
    
    // 3. Paint over the pencil icon at the bottom-right (center approx x=338, y=338)
    const px = 338;
    const py = 338;
    const radius = 36;
    const circleCenterX = 180;
    const circleCenterY = 180;
    const circleRadius = 167;
    
    for (let x = px - radius; x <= px + radius; x++) {
      for (let y = py - radius; y <= py + radius; y++) {
        if (x >= 0 && x < cropW && y >= 0 && y < cropH) {
          const dx = x - px;
          const dy = y - py;
          if (dx * dx + dy * dy <= radius * radius) {
            const cx = x - circleCenterX;
            const cy = y - circleCenterY;
            if (cx * cx + cy * cy < circleRadius * circleRadius) {
              image.setPixelColor(bgColor, x, y);
            } else {
              image.setPixelColor(outerColor, x, y);
            }
          }
        }
      }
    }
    
    // 4. Redraw the border line
    for (let a = 0; a < 360; a += 0.05) {
      const rad = a * Math.PI / 180;
      const x = Math.round(circleCenterX + circleRadius * Math.cos(rad));
      const y = Math.round(circleCenterY + circleRadius * Math.sin(rad));
      if (x >= 0 && x < cropW && y >= 0 && y < cropH) {
        image.setPixelColor(borderColor, x, y);
      }
    }
    
    // 5. Write outputs
    await image.write('src/assets/logo.jpeg');
    await image.write('src/assets/logo_cropped.jpeg');
    console.log("Success! Cropped and cleaned logo with exact math coordinates.");
  } catch (err) {
    console.error("Error cropping and cleaning logo:", err);
  }
}

cropAndCleanLogo();
