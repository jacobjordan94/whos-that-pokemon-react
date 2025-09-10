import { useEffect } from "react";
import useFetch from "./Fetch";

export default function usePokeList() {
    const [ pokeList, fetchPokeList ] = useFetch();

    useEffect(() => {
        fetchPokeList('https://pokeapi.co/api/v2/pokemon/', { limit: -1 });
    }, [])

    return [ pokeList ];
}
