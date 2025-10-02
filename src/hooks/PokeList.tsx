import useFetch from "./Fetch";

export default function usePokeList() {
    return useFetch('https://pokeapi.co/api/v2/pokemon/', { limit: -1 });
}
