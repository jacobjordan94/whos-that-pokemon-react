import useFetch from "./Fetch";

export default function usePokemon() {
    const [ pokemon, _fetchPokemon ] = useFetch();

    function fetchPokemon(pokemonName: string) {
        _fetchPokemon('https://pokeapi.co/api/v2/pokemon/' + pokemonName);
    }

    return [ pokemon, fetchPokemon ];
}