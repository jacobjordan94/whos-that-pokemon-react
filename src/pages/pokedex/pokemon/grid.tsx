import { type PokedexOutletContext } from "@/layouts/pokedex-layout";
import { useNavigate, useOutletContext } from "react-router";
import PokedexGridLayout from "../layouts/grid";
import { useEffect, useState, type ComponentProps } from "react";
import usePokemon from "@/hooks/Pokemon";
import PokeImage from "@/components/poke-image";
import { PKDXUI } from "@/components/pokedex-icons";
import PokedexPageBase from "../page-base";

export default function PokedexGridPage({}) {
    const { pokeList, setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();
    const [ current, setCurrent ] = useState(0);
    const navigate = useNavigate();

    function onChoose(index: number) {
        navigate('../detail/' + pokeList.results[index].name);
    }

    useEffect(() => {
        if(!setFooterControls || !setFooterDisplay) return;
        setFooterControls([{ buttons: ['up', 'down', 'left', 'right'], label: 'navigate' }, { buttons: ['a'], label: 'select' }]);
        setFooterDisplay('controls');
    }, [ setFooterControls, setFooterDisplay ]);

    return (
        <PokedexPageBase name="pokemon-grid max-w-[85cqw] m-auto flex">
            <PokedexGridLayout className="my-auto" rows="4" cols="7" setCurrent={setCurrent} onChoose={index => onChoose(index)}>
            {   pokeList.results.map((pl, i) => 
                    <PokemonGridItem key={pl.name} pokemonName={pl.name} selected={current === i} />
            )}
            </PokedexGridLayout>
        </PokedexPageBase>
    );
}

type PokemonGridItemProps = ComponentProps<'div'> & {
    pokemonName: string;
    selected?: boolean;
};
function PokemonGridItem({ pokemonName, selected = false }: PokemonGridItemProps) {
    const { data: pokemon, loading, error } = usePokemon(pokemonName);
    return ( 
        <div data-selected={selected} className="m-auto size-full duration-500 rounded-md transition-[background-color,box-shadow] data-[selected=true]:bg-white/20 inset-shadow-black/30 data-[selected=true]:inset-shadow-sm">
            { loading && <PKDXUI.Loading /> }
            { pokemon && <PokeImage variant="gen8-icon" sprites={pokemon.sprites} className="" /> }
        </div>
    );
}