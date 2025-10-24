import { loadImage } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function useImage(src: string, fallback?: string) {
    const [ image, setImage ] = useState<HTMLImageElement | null>(null);
    const [ loading, setLoading ] = useState<boolean>(false);
    const [ error, setError ] = useState<boolean>(false);

    useEffect(() => {
        let isMounted = true;
        let attemptedFallback = false;

        const load = async (url: string) => {
            setLoading(true);
            try {
                const img = await loadImage(url);
                if (isMounted) {
                    setImage(img);
                    setLoading(false);
                    setError(false);
                }
            } catch {
                if (!attemptedFallback && fallback) {
                    attemptedFallback = true;
                    load(fallback);
                } else if (isMounted) {
                    setImage(null);
                    setLoading(false);
                    setError(true)
                }
            }
        };

        setImage(null);
        load(src);

        return () => {
            isMounted = false;
        };
    }, [src, fallback]);

    return { image, loading, error };
}
