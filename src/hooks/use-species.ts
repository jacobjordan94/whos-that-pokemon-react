import type { PokemonSpecies } from "@/types/pokemon-species";
import useFetch from "./Fetch";
import type { NamedAPIResource } from "@/types/Pokemon";

function usePokemonSpecies(pokemonName: string | undefined | null) {
    const url = pokemonName ? `https://pokeapi.co/api/v2/pokemon-species/${pokemonName}` : null;
    return useFetch<PokemonSpecies>(url);
}

function useSpecies(params?: any) {
    return useFetch<NamedAPIResource[]>('https://pokeapi.co/api/v2/pokemon-species', params);
}

export default { usePokemonSpecies, useSpecies };