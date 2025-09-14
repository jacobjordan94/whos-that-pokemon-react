import { useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import usePokemon from "@/hooks/Pokemon";
import { AspectRatio } from "./ui/aspect-ratio";
import { Skeleton } from "./ui/skeleton";

export default function PokeCard({ pokemon, load = false }) {

    const [ detailedPokemon, fetchPokemon ] = usePokemon();

    useEffect(() => {
        if(load) {
            setTimeout(() => fetchPokemon(pokemon.name), 1000);
        } 
    }, [ load ]);

    useEffect(() => console.log(detailedPokemon), [ detailedPokemon ]);

    return (
        <Card className="poke-card p-0">
            <CardContent className="p-0">
                <PokeCardImage src={detailedPokemon ? detailedPokemon.sprites.other['official-artwork'].front_default : null} />
            </CardContent>
        </Card>
    );
}

function PokeCardImage({ src }) {
    return (
        <AspectRatio ratio={1} className="group/cardImage relative" data-ready={Boolean(src)}>
            <Skeleton className="bg-black absolute top-0 left-0 right-0 bottom-0 z-10 group-data-[ready=true]/cardImage:animate-none group-data-[ready=true]/cardImage:opacity-0 transition-opacity" />
            { src && <img src={ src } className="object-cover filter-[brightness(0)]" /> }
        </AspectRatio>
    );
}