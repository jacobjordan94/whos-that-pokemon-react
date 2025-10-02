import { useNavigate, useOutletContext } from "react-router";
import { useEffect, useMemo } from "react";
import Image from "@/components/Image";
import { Skeleton } from "@/components/ui/skeleton";
import { useDPad } from "@/contexts/DPadContext";
import { cn } from "@/lib/utils";
import PokemonNameFormatted from "@/components/pokemon-name";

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

    const grids = {
        scanline: "bg-[linear-gradient(0deg,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:4px_4px]",
        dot: "bg-[radial-gradient(circle,rgba(0,0,0,0.15)_1px,transparent_1px)] bg-[size:8px_8px]",
        large: "bg-[linear-gradient(0deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]",
    };

    if(!pokemon) return <Skeleton className="size-full" />
    return (
        <div className="default-pokedex-screen flex items-stretch h-full bg-green-700 inset-shadow-black inset-shadow-sm relative font-['Press_Start_2P']">
            <div className="flex-grow flex flex-col items-stretch text-white h-full opacity-80">
                <div className="image-wrap flex-grow flex justify-center">
                    <Image className="[image-rendering:pixelated]" src={pokemon.sprites.front_default} />
                </div>
                <div className="info text-center pb-[3%] text-[1vw]">
                    <PokemonNameFormatted>
                        { pokemon.name }
                    </PokemonNameFormatted>
                </div>
            </div>
            {/* Grid overlay */}
            <div className={cn("absolute inset-0 pointer-events-none z-20", grids.scanline)} />
        </div>
    );
}
