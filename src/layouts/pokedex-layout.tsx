import Pokedex from "@/components/pokedex/pokedex";
import usePokemon from "@/hooks/Pokemon";
import { useEffect } from "react";
import { Outlet, useParams } from "react-router";
import { DPadProvider } from "@/contexts/DPadContext";

export default function PokedexLayout() {

    const { pokemonID } = useParams();
    const [ pokemon, fetchPokemon ] = usePokemon();

    useEffect(() => {
        if(!pokemonID) return;
        fetchPokemon(pokemonID);
    }, [ pokemonID ]);

    return (
        <DPadProvider>
            <div className="w-[70vw] portrait:h-screen m-[0_auto] landscape:h-full flex items-center justify-center portrait:p-[1%] portrait:m-[unset] portrait:w-full">
                <Pokedex className="w-full portrait:h-full drop-shadow-black/50 drop-shadow-2xl">
                    <Outlet context={{ pokemon }} />
                </Pokedex>
            </div>
        </DPadProvider>
    );
}
