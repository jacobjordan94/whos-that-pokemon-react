import { useOutletContext } from "react-router";
import Pokedex from "@/components/Pokedex.components";

export default function PokedexPage({ pokeList }: { pokeList: any }) {
    
    const pokemon = useOutletContext<any>();

    return (
        pokemon &&
            <Pokedex
                pokemonName={pokemon.name}
                spriteUrl={pokemon.sprites.front_default}
                pokedexId={pokemon.id}
                type={pokemon.types[0].type.name}
            ></Pokedex>
    );
}
