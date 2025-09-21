import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = error => rej(error);
    img.crossOrigin = 'anonymous';
    img.src = src;
  });
}

export type PokemonPalette = { error: boolean, colors?: number[][] };
export async function extractColors(
  imageSrc: string,
  unique: boolean = true
): Promise<PokemonPalette> {
  function getSquareColorGrid(ctx: CanvasRenderingContext2D): number[][] {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const data = ctx.getImageData(0, 0, width, height).data;

    let minX = width, maxX = 0, minY = height, maxY = 0;

    // First, find the bounding box of non-transparent pixels
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;
        const alpha = data[index + 3];

        if (alpha !== 0) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Handle completely transparent image
    if (minX > maxX || minY > maxY) {
      return [];
    }

    const croppedWidth = maxX - minX + 1;
    const croppedHeight = maxY - minY + 1;
    const squareSize = Math.max(croppedWidth, croppedHeight);
    const offsetX = Math.floor((squareSize - croppedWidth) / 2);
    const offsetY = Math.floor((squareSize - croppedHeight) / 2);

    // Create the square grid
    const squareGrid: number[][] = [];

    for (let y = 0; y < squareSize; y++) {
      for (let x = 0; x < squareSize; x++) {
        const sourceX = x - offsetX + minX;
        const sourceY = y - offsetY + minY;

        let rgba: [number, number, number, number] = [0, 0, 0, 0]; // Default transparent

        if (
          sourceX >= minX &&
          sourceX <= maxX &&
          sourceY >= minY &&
          sourceY <= maxY
        ) {
          const idx = (sourceY * width + sourceX) * 4;
          rgba = [
            data[idx],
            data[idx + 1],
            data[idx + 2],
            data[idx + 3],
          ];
        }

        squareGrid.push(rgba);
      }
    }

    return squareGrid;
  }

  try {
    const image = await loadImage(imageSrc);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) return { error: true };

    canvas.width = image.width;
    canvas.height = image.height;
    ctx.drawImage(image, 0, 0);

    const rawGrid = getSquareColorGrid(ctx);

    if (!rawGrid.length) {
      return { error: false, colors: [] }; // Entirely transparent
    }

    // If unique is true, filter duplicate colors
    const colors = unique
      ? Array.from(
          new Set(rawGrid.map(pixel => pixel.join(',')))
        ).map(str => str.split(',').map(Number))
      : rawGrid;

    return { error: false, colors };
  } catch (_err) {
    return { error: true };
  }
}


export function rgbToHex(r: number, g: number, b: number) {
  function componentToHex(c: number) {
    var hex = c.toString(16);
    return hex.length == 1 ? "0" + hex : hex;
  }
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}
