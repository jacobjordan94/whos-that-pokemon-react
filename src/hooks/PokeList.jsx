import { useEffect } from "react";
import useFetch from "./Fetch";

export default function usePokeList() {
    const [ pokeList, fetchPokeList ] = useFetch('pokeapi.co/api/v2/pokemon/', { limit: -1 });

    useEffect(() => {
        fetchPokeList();
    }, [])

    return [ pokeList ];
}
