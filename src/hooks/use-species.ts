import type { PokemonSpecies } from "@/types/pokemon-species";
import useFetch from "./Fetch";

export default function useSpecies(pokemonName: string | undefined | null) {
    const url = pokemonName ? `https://pokeapi.co/api/v2/pokemon-species/${pokemonName}` : null;
    return useFetch<PokemonSpecies>(url);
}