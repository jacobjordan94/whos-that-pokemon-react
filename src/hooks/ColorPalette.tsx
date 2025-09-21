import { useEffect, useState } from 'react';
import { extractColors, type PokemonPalette } from '@/lib/utils';

const paletteCache = new Map<string, PokemonPalette>();
export default function useColorPalette(
  imageSrc: string | null | undefined,
  unique: boolean = true
) {
  const [palette, setPalette] = useState<PokemonPalette>({ error: false });1

  useEffect(() => {
    if (!imageSrc) return;

    const cacheKey = `${imageSrc}::${unique}`;

    let cancelled = false;

    const cached = paletteCache.get(cacheKey);
    if (cached) {
      setPalette(cached);
      return;
    }

    extractColors(imageSrc, unique).then((result: PokemonPalette) => {
      if (cancelled) return;
      paletteCache.set(cacheKey, result);
      setPalette(result);
    });

    return () => {
      cancelled = true;
    };
  }, [imageSrc, unique]);

  return palette;
}
