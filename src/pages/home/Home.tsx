import { useEffect, useState } from "react";

export default function HomePage({ pokeList }) {
    const [ pokemon, setPokemon ] = useState();

    useEffect(() => {
        setPokemon(pokeList.results);
    }, [pokeList]);

    return ( pokemon &&
        <div className="home-page">
        {
            pokemon.map(pokemon => <div>{ pokemon.name }</div>)
        }
        </div>
    );
}
