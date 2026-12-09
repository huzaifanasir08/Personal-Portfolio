// Demo data for the Smart LeatherDyeBot preview. Nothing here talks to the real API.

export const LOGO = '/projects/smart-leatherdyebot/assets/logo.png';

/** Leather swatches the demo can "photograph". Colours are what the stand-in model reads back. */
export const SWATCHES = [
  { name: 'Tan', rgb: [181, 121, 63] },
  { name: 'Cognac', rgb: [154, 74, 28] },
  { name: 'Chocolate', rgb: [78, 44, 28] },
  { name: 'Burgundy', rgb: [109, 31, 42] },
  { name: 'Olive', rgb: [94, 88, 52] },
];

/** Prediction log, newest first (the API orders by -id). */
export const SEED_LOGS = [
  { id: 9, predicted: [92, 54, 36], red: 92, green: 54, blue: 36, difference: [0, 0, 0], is_validated: false, timestamp: '2025-08-02 15:41:07' },
  { id: 8, predicted: [112, 36, 45], red: 112, green: 36, blue: 45, difference: [-3, -5, -3], is_validated: true, timestamp: '2025-08-02 11:18:52' },
  { id: 7, predicted: [41, 37, 35], red: 41, green: 37, blue: 35, difference: [0, 0, 0], is_validated: false, timestamp: '2025-08-01 16:05:33' },
  { id: 6, predicted: [154, 74, 28], red: 154, green: 74, blue: 28, difference: [6, -4, -2], is_validated: true, timestamp: '2025-08-01 12:47:10' },
  { id: 5, predicted: [196, 162, 118], red: 196, green: 162, blue: 118, difference: [0, 0, 0], is_validated: false, timestamp: '2025-07-31 17:22:45' },
  { id: 4, predicted: [181, 121, 63], red: 181, green: 121, blue: 63, difference: [-5, 3, 4], is_validated: true, timestamp: '2025-07-31 10:09:18' },
  { id: 3, predicted: [128, 82, 51], red: 128, green: 82, blue: 51, difference: [2, -3, 1], is_validated: true, timestamp: '2025-07-30 14:36:02' },
  { id: 2, predicted: [70, 41, 30], red: 70, green: 41, blue: 30, difference: [0, 0, 0], is_validated: false, timestamp: '2025-07-30 09:54:41' },
  { id: 1, predicted: [160, 98, 54], red: 160, green: 98, blue: 54, difference: [4, 1, -2], is_validated: true, timestamp: '2025-07-29 16:12:27' },
];

/** Draws a leather-like swatch (base colour plus balanced grain) and returns it as a data URL. */
export function makeSwatchImage([r, g, b], size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  // Deterministic noise so the same swatch always reads the same colour.
  let seed = r * 65536 + g * 256 + b + 1;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 0; i < size * size; i++) {
    const x = i % size;
    const y = Math.floor(i / size);
    // Grain: fine noise plus soft creases, balanced around zero so the average stays on the base colour.
    const crease = Math.sin(x / 9 + Math.sin(y / 23) * 3) * Math.cos(y / 13) * 10;
    const n = (rand() - 0.5) * 26 + crease;
    img.data[i * 4] = Math.max(0, Math.min(255, r + n));
    img.data[i * 4 + 1] = Math.max(0, Math.min(255, g + n));
    img.data[i * 4 + 2] = Math.max(0, Math.min(255, b + n));
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.92);
}

/**
 * Stand-in for the Keras model: resizes the photo to 128×128 (the model's input size)
 * and returns its average RGB.
 */
export function readColour(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, 128, 128);
      const { data } = ctx.getImageData(0, 0, 128, 128);
      const sum = [0, 0, 0];
      for (let i = 0; i < data.length; i += 4) {
        sum[0] += data[i];
        sum[1] += data[i + 1];
        sum[2] += data[i + 2];
      }
      const count = data.length / 4;
      resolve(sum.map((v) => Math.round(v / count)));
    };
    image.onerror = reject;
    image.src = src;
  });
}

export function timestampNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
