import usePokemon from "@/hooks/Pokemon";
import { useEffect } from "react";
import { useParams } from "react-router";
import Pokedex from "@/components/Pokedex.components";

export default function PalettePage({ pokeList }: { pokeList: any }) {
    const { pokemonID } = useParams();
    const [pokemon, fetchPokemon] = usePokemon();

    useEffect(() => {
        fetchPokemon(pokemonID);
    }, [pokemonID]);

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
