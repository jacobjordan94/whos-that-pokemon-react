import { extractColors } from "@/lib/utils";
import { useEffect, useState } from "react";

export type ColorPalettte = { loading: boolean, error: boolean, colors?: number[][] };
export default function useColorPalette(imageSrc: string | undefined): [ Partial<ColorPalettte> | ColorPalettte ] {
    const [ colorPalette, setColorPalette ] = useState<Partial<ColorPalettte>>({ loading: false });

    useEffect(() => {
        if(!imageSrc) return;
        setColorPalette({loading: true, error: false});
        extractColors(imageSrc)
            .then(p => setColorPalette({loading: false, ...p }));
    }, [imageSrc])

    return [ colorPalette ];
}