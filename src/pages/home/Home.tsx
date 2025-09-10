import PokeCarousel from "@/components/PokeCarousel";
import { useEffect, useState } from "react";

export default function HomePage({ pokeList }) {
    const [ pokemon, setPokemon ] = useState();

    useEffect(() => {
        setPokemon(pokeList.results);
    }, [pokeList]);

    return ( pokemon &&
        <div className="home-page">
            <PokeCarousel pokemon={pokemon} />
        </div>
    );
}
