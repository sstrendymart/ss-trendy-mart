import { Jimp } from 'jimp';

async function scanLogo() {
  try {
    const image = await Jimp.read('src/assets/logo.jpeg');
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    console.log(`Image loaded: ${width}x${height}`);
    
    const x = Math.round(width / 2);
    let topY = -1;
    let bottomY = -1;
    
    for (let y = 100; y < 1100; y++) {
      const color = image.getPixelColor(x, y);
      const r = (color >> 24) & 0xff;
      if (r < 240) {
        if (topY === -1) {
          topY = y;
        }
        bottomY = y;
      }
    }
    
    console.log(`Vertical bounds at center line (x=${x}): topY=${topY}, bottomY=${bottomY}`);
    
    const centerY = Math.round((topY + bottomY) / 2);
    let leftX = -1;
    let rightX = -1;
    
    for (let currentX = 0; currentX < width; currentX++) {
      const color = image.getPixelColor(currentX, centerY);
      const r = (color >> 24) & 0xff;
      if (r < 240) {
        if (leftX === -1) {
          leftX = currentX;
        }
        rightX = currentX;
      }
    }
    
    console.log(`Horizontal bounds at centerY=${centerY}: leftX=${leftX}, rightX=${rightX}`);
    
    const centerX = Math.round((leftX + rightX) / 2);
    const radiusX = Math.round((rightX - leftX) / 2);
    const radiusY = Math.round((bottomY - topY) / 2);
    
    console.log(`Calculated Circle Center: (${centerX}, ${centerY})`);
    console.log(`Calculated Circle Radius: R_x=${radiusX}, R_y=${radiusY}`);
  } catch (err) {
    console.error(err);
  }
}

scanLogo();
