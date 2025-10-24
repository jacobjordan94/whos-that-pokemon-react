import type { PokemonListResponse } from "@/types/Pokemon";
import useFetch from "./Fetch";

export default function usePokeList() {
    return useFetch<PokemonListResponse>('https://pokeapi.co/api/v2/pokemon/', { limit: -1 });
}
