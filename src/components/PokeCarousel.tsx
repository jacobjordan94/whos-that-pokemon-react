import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "./ui/carousel";
import PokeCard from "./PokeCard";

export default function PokeCarousel({ pokemon }) {
    const [ api, setApi ] = useState<CarouselApi>();
    const [ current, setCurrent ] = useState<number>(0);
    useEffect(() => {
        if (!api) return;
        setCurrent(api.selectedScrollSnap());
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);

    useEffect(() => console.log('current', current), [ current ]);

    return (
        <Carousel setApi={setApi}>
            <CarouselContent>
            { pokemon.map((pkmn, i) => (
                <CarouselItem key={i}>
                    { pkmn.name }
                    <PokeCard pokemon={pkmn} load={current === i}></PokeCard>
                </CarouselItem>
            ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
}