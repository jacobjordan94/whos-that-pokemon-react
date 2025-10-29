import { useEffect, useState, type ComponentProps } from "react";
import PokedexPageBase from "../../page-base";
import { useLocation, useOutletContext } from "react-router";
import { cn } from "@/lib/utils";
import type { PokedexOutletContext } from "@/layouts/pokedex-layout";
import { Selector } from "@/components/pokedex/selector";
import PokedexSelectorLayout from "../../layouts/selector";
import PokedexGridLayout from "../../layouts/grid";
import type { NamedAPIResource } from "@/types/Pokemon";
import Colors from '@/hooks/use-pokemon-colors';
import usePokemon from "@/hooks/Pokemon";
import PokeImage from "@/components/poke-image";
import { PKDXUI } from "@/components/pokedex-icons";
import PokedexTypography from "@/components/pokedex/pokedex-typography";

export default function PokedexFilterColorPage({}) {
    const location = useLocation();
    const [ currentColor, setCurrentColor ] = useState(0);
    const [ currentPokemon, setCurrentPokemon ] = useState(0);
    const { data: pokemonByColor, loading: pokemonLoading, error: pokemonError } = Colors.usePokemonByColor(currentColor + 1);
    const { setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();
    const { data: colors, loading: possibleColorsLoading, error: possibleColorsError } = Colors.usePokemonColors();

    useEffect(() => {
        if(!location || !location.state?.color) return;
        setCurrentColor(location.state?.color);
    }, [ location.state?.color ]);

    useEffect(() => {
        if(!setFooterControls || !setFooterDisplay) return;
        setFooterControls([
            { label: 'navigate', buttons: ['left', 'right']},
            { label: 'select', buttons: ['a'] },
            { label: 'back', buttons: ['b'] },
        ]);
        setFooterDisplay('controls');
    }, [ setFooterDisplay, setFooterControls ]);

    return (
        <PokedexPageBase name="pokedex-filter-color">
            <PokedexSelectorLayout
                side="left" 
                className="size-full overflow-hidden relative"
                selectorComponent={<ColorSelector colors={colors?.results} current={currentColor} setCurrent={setCurrentColor} />}
            >
                <PokedexGridLayout data-loading={pokemonLoading} rows={3} cols={5} className="flex-1 max-h-full pt-[2.5cqh] opacity-0 data-[loading=false]:opacity-100 transition-opacity">
                { pokemonByColor?.pokemon_species.map(pkmn => 
                    <PokeGridItem key={pkmn.name} name={pkmn.name} />
                )}
                </PokedexGridLayout>
                <PokedexTypography.XS className="text-center capitalize absolute top-0 pt-[0.5cqh] w-full pe-[3cqw]">{ colors?.results[currentColor].name }</PokedexTypography.XS>
                <div data-loading={pokemonLoading} className="loading transition-opacity absolute top-0 left-0 right-0 bottom-0 data-[loading=false]:opacity-0 flex">
                    <PKDXUI.Loading className="mx-auto my-auto size-[5cqh] animate-spin"/>
                </div>
            </PokedexSelectorLayout>
        </PokedexPageBase>
    );
}

type ColorSelectorProps = ComponentProps<'div'> & {
    current: number;
    setCurrent: (value: number) => void;
    colors?: NamedAPIResource[];
};
function ColorSelector({ colors, current, setCurrent }: ColorSelectorProps) {
    if(!colors) return;
    return (
        <Selector
            current={current} 
            setCurrent={setCurrent} 
            orientation="vertical" 
            className="justify-around w-[3cqw]"
        >
            { colors.map((color, i) => 
                <span
                    data-selected={i === current}
                    key={color.name} 
                    className={cn(
                        "w-full h-[2.75cqw] transition-[transform,translate,scale] rounded-r-[0.75cqw] border-[1px]",
                        "data-[selected=true]:scale-120 data-[selected=false]:-translate-x-[1cqh]"
                    )}
                    style={{ backgroundColor: color.name }}
                >
                </span>
            )}
        </Selector>
    );

}

const Loader = () => 
    <div className="size-full p-[1cqw]">
        <div className="size-full animate-pulse bg-white/20 rounded-[2.5cqw]" />
    </div>
type PokeGridItemProps = ComponentProps<'div'> & {
    name: string;
};
function PokeGridItem({ name }: PokeGridItemProps) {
    const { data: pokemon, loading, error } = usePokemon(name);
    if(!pokemon) return null;
    return (
        <div className="size-full">
            <PokeImage loader={<Loader />} sprites={pokemon.sprites} variant="official-artwork" className="size-full object-contain" />
        </div>
    );
}

