import { extractColors } from "@/lib/utils";
import { useEffect, useState } from "react";

export type ColorPalette = { loading: boolean, error: boolean, colors?: number[][] };
const cache = new Map<string, { colors?: number[][]; error: boolean }>();

export default function useColorPalette(imageSrc: string | undefined): ColorPalette {
    const [ colorPalette, setColorPalette ] = useState<ColorPalette>({ loading: false, error: false, colors: undefined });

    useEffect(() => {
        if(!imageSrc) {
            setColorPalette({ loading: false, error: false, colors: undefined });
            return;
        }

        if(cache.has(imageSrc)) {
            setColorPalette({ loading: false, ...cache.get(imageSrc)! });
            return;
        }

        let cancelled = false;
        setColorPalette({ loading: true, error: false, colors: undefined });
        
        extractColors(imageSrc).then(result => {
            if(cancelled) return;
            cache.set(imageSrc, result);
            setColorPalette({ loading: false, ...result });
        });        

        return () => {
            cancelled = true;
        };
    }, [imageSrc]);

    return colorPalette;
}