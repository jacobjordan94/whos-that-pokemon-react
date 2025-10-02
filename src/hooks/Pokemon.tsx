import useFetch from "./Fetch";
import type { Pokemon } from "../types/Pokemon";

export default function usePokemon(pokemonName: string | null | undefined) {
    const url = pokemonName ? `https://pokeapi.co/api/v2/pokemon/${pokemonName}` : null;
    return useFetch<Pokemon>(url);
}