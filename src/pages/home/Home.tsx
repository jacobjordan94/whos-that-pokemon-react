import PokeCarousel from "@/components/PokeCarousel";
import type { NamedAPIResource, PokemonListResponse } from "@/types/Pokemon";
import { useEffect, useState } from "react";

export default function HomePage({ pokeList }: { pokeList: PokemonListResponse }) {
    const [ pokemon, setPokemon ] = useState<NamedAPIResource[]>();

    useEffect(() => {
        setPokemon(pokeList.results);
    }, [pokeList]);

    return ( pokemon &&
        <div className="home-page">
            <PokeCarousel pokemon={pokemon} />
        </div>
    );
}
