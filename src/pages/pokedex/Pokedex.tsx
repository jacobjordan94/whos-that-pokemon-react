import { useNavigate, useOutletContext } from "react-router";
import { useEffect, useMemo } from "react";
import Image from "@/components/Image";
import { Skeleton } from "@/components/ui/skeleton";
import { useDPad } from "@/contexts/DPadContext";
import { cn } from "@/lib/utils";
import PokemonNameFormatted from "@/components/pokemon-name";
import { PokedexPageBase } from "@/layouts/pokedex-layout";

export default function PokedexPage({ pokeList }: any) {
    const { pokemon } = useOutletContext<any>();
    const { registerHandler } = useDPad();
    const navigate = useNavigate();

    const navigation = useMemo(() => {
        if (!pokeList?.results || !pokemon) return null;

        const results = pokeList.results;
        const currentIndex = results.findIndex((pkmn: any) => pkmn.name === pokemon.name);

        if (currentIndex === -1) return null;

        const prevIndex = currentIndex === 0 ? results.length - 1 : currentIndex - 1;
        const nextIndex = currentIndex === results.length - 1 ? 0 : currentIndex + 1;

        return {
            prev: results[prevIndex],
            next: results[nextIndex]
        };
    }, [pokemon, pokeList]);

    useEffect(() => {
        if (!navigation) return;

        registerHandler((direction) => {
            if (direction === 'left') {
                navigate(`../${navigation.prev.name}`, { relative: 'path' });
            } else if (direction === 'right') {
                navigate(`../${navigation.next.name}`, { relative: 'path' });
            }
        });
    }, [registerHandler, navigation, navigate]);

    if(!pokemon) return <Skeleton className="size-full" />
    return (
        <PokedexPageBase name="home" className="flex flex-col items-stretch text-white">
            <div className="image-wrap flex-grow flex justify-center">
                <Image className="[image-rendering:pixelated]" src={pokemon.sprites.front_default} />
            </div>
            <div className="info text-center pb-[3%] text-[1vw]">
                <PokemonNameFormatted>
                    { pokemon.name }
                </PokemonNameFormatted>
            </div>
        </PokedexPageBase>
    );
}
