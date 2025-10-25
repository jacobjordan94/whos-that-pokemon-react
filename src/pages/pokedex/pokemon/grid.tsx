import { PokedexPageBase, type PokedexOutletContext } from "@/layouts/pokedex-layout";
import { useNavigate, useOutletContext } from "react-router";
import PokedexGridLayout from "../layouts/grid";
import { useEffect, useMemo, useState, type ComponentProps } from "react";
import usePokemon from "@/hooks/Pokemon";
import PokeImage from "@/components/poke-image";
import { PKDXUI } from "@/components/pokedex-icons";

export default function PokedexGridPage({}) {
    const { pokeList, setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();
    const [ page, setPage ] = useState(1);
    const [ current, setCurrent ] = useState(0);
    const limit = 15;
    const totalPages = Math.ceil(pokeList.results.length / limit);
    const navigate = useNavigate();

    const range = useMemo(() => {
        return ({
            start: (page - 1) * limit,
            end: page * limit,
        });
    }, [ page, limit ]);

    function onChoose(index: number) {
        navigate('../detail/' + pokeList.results[index].name);
    }

    useEffect(() => {
        if(!setFooterControls || !setFooterDisplay) return;
        setFooterControls([{ buttons: ['up', 'down', 'left', 'right'], label: 'navigate' }, { buttons: ['a'], label: 'select' }]);
        setFooterDisplay('controls');
    }, [ setFooterControls, setFooterDisplay ]);

    return (
        <PokedexGridLayout rows="3" cols="5" asChild setCurrent={setCurrent} onChoose={index => onChoose(index)}>
            <PokedexPageBase name="pokemon-grid max-w-[85cqw] m-auto">
            {   pokeList.results.slice(range.start, range.end).map((pl, i) => 
                    <PokemonGridItem key={pl.name} pokemonName={pl.name} selected={current === i} />
            )}
            </PokedexPageBase>
        </PokedexGridLayout>
    );
}

type PokemonGridItemProps = ComponentProps<'div'> & {
    pokemonName: string;
    selected?: boolean;
};
function PokemonGridItem({ pokemonName, selected = false }: PokemonGridItemProps) {
    const { data: pokemon, loading, error } = usePokemon(pokemonName);
    return ( 
        <div data-selected={selected} className="m-auto duration-500 rounded-md transition-[background-color,box-shadow] data-[selected=true]:bg-white/20 inset-shadow-black/30 data-[selected=true]:inset-shadow-sm">
            { loading && <PKDXUI.Loading /> }
            { pokemon && <PokeImage variant="gen8-icon" sprites={pokemon.sprites} className="" /> }
        </div>
    );
}