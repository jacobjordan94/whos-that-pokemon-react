import type { NamedAPIResource } from "@/types/Pokemon";
import useFetch from "./Fetch";

type PokemonColorsResponse = {
    count: number;
    results: NamedAPIResource[];
};
export default function usePokemonColors() {
    return useFetch<PokemonColorsResponse>('https://pokeapi.co/api/v2/pokemon-color');
}
