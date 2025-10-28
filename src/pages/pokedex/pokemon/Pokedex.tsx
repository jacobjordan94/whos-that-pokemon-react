import { useNavigate, useOutletContext } from "react-router";
import { useEffect, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import PokemonNameFormatted from "@/components/pokemon-name";
import { type PokedexOutletContext } from "@/layouts/pokedex-layout";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import PokeImage from "@/components/poke-image";
import PokedexPageBase from "../page-base";


export default function PokedexPage() {
    const { pokemon, pokeList } = useOutletContext<PokedexOutletContext>();
    const { registerHandler } = usePokedexButtons();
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

        const cleanup = registerHandler((button) => {
            switch(button) {
                case 'left':  navigate(`../${navigation.prev.name}`, { relative: 'path' }); break;
                case 'right': navigate(`../${navigation.next.name}`, { relative: 'path' }); break;
                case 'a': break;
                case 'b': navigate('..'); break;
            }
        });
        return cleanup;
    }, [registerHandler, navigation, navigate]);

    if(!pokemon) return <Skeleton className="size-full" />
    return (
        <PokedexPageBase name="home" className="flex flex-col items-stretch text-white">
            <div className="image-wrap flex justify-center w-[33cqw] m-auto">
                <PokeImage className="aspect-square w-full" variant="home" sprites={pokemon.sprites} />
            </div>
            <div className="info text-center pb-[3%] text-[1vw]">
                <PokemonNameFormatted>
                    { pokemon.name }
                </PokemonNameFormatted>
            </div>
        </PokedexPageBase>
    );
}
