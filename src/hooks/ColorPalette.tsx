import { extractColors } from "@/lib/utils";
import { useEffect, useState } from "react";

export type ColorPalette = { loading: boolean, error: boolean, colors?: number[][] };
export default function useColorPalette(imageSrc: string | undefined): ColorPalette {
    const [ colorPalette, setColorPalette ] = useState<ColorPalette>({ loading: false, error: false, colors: undefined });

    useEffect(() => {
        if(!imageSrc) {
            setColorPalette({ loading: false, error: false, colors: undefined });
            return;
        }
        let cancelled = false;
        setColorPalette({ loading: true, error: false, colors: undefined });
        
        extractColors(imageSrc).then(result => {
            if(cancelled) return;
            setColorPalette({ loading: false, ...result });
        });        

        return () => {
            cancelled = true;
        };
    }, [imageSrc]);

    return colorPalette;
}