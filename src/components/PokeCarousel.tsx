import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "./ui/carousel";

export default function PokeCarousel({ pokemon }) {
    const [ api, setApi ] = useState<CarouselApi>();
    const [ current, setCurrent ] = useState<number>(0);
    useEffect(() => {
        if (!api) return;
        setCurrent(api.selectedScrollSnap() + 1)
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1)
        });
    }, [api]);

    return (
        <Carousel setApi={setApi}>
            <CarouselContent>
            { pokemon.map((pkmn, i) => (
                <CarouselItem key={i}>
                    { pkmn.name }
                </CarouselItem>
            ))}
            </CarouselContent>
        </Carousel>
    );
}