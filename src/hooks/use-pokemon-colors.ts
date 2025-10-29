import type { NamedAPIResource } from "@/types/Pokemon";
import useFetch from "./Fetch";
import type { PokeAPILanguage } from "@/types/language";

type PokemonColorsResponse = {
    count: number;
    results: NamedAPIResource[];
};
function usePokemonColors() {
    return useFetch<PokemonColorsResponse>('https://pokeapi.co/api/v2/pokemon-color');
}

type PokemonByColorResponse = {
    id: number;
    name: string;
    names: PokeAPILanguage[];
    pokemon_species: NamedAPIResource[];
};
function usePokemonByColor(color: number | string) {
    const url = color ? `https://pokeapi.co/api/v2/pokemon-color/${color}` : null;
    return useFetch<PokemonByColorResponse>(url);
}

export default { usePokemonColors, usePokemonByColor };
