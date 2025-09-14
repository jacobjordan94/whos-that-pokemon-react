import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractColors(imageSrc: string): Promise<number[][]> {
  return new Promise(res => {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const img = new Image();
    img.onload = () => {
      c.width = img.width;
      c.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const colorSet = findColors(ctx as CanvasRenderingContext2D);
      res(
        Array.from([...colorSet]).map(rgbString => rgbString.split(',').map(Number))
      );
    };
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
  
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
  });
}

export function rgbToHex(r: number, g: number, b: number) {
  function componentToHex(c: number) {
    var hex = c.toString(16);
    return hex.length == 1 ? "0" + hex : hex;
  }
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}
