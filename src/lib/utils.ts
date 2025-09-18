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
export async function extractColors(imageSrc: string): Promise<PokemonPalette> {
  function findColors(ctx: CanvasRenderingContext2D) {
    const set = new Set<string>();
    for(let i = 0; i < ctx.canvas.width; i++) {
      for(let j = 0; j < ctx.canvas.height; j++) {
        set.add(
          ctx.getImageData(i, j, 1, 1).data.slice(0, 3).join(',')
        );
      }
    }
    set.delete('0,0,0');
    return set;
  }
  return loadImage(imageSrc)
    .then(image => {
      const c = document.createElement('canvas');
      const ctx = c.getContext('2d');
      c.width = image.width;
      c.height = image.height;
      ctx?.drawImage(image, 0, 0);
      const colorSet = findColors(ctx as CanvasRenderingContext2D);
      const colors = Array.from([...colorSet]).map(rgbString => rgbString.split(',').map(Number));
      return { error: false, colors };
    })
    .catch(_err => {
      return { error: true };
    });
}

export function rgbToHex(r: number, g: number, b: number) {
  function componentToHex(c: number) {
    var hex = c.toString(16);
    return hex.length == 1 ? "0" + hex : hex;
  }
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}
