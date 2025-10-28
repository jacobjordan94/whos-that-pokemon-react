import { Children, useEffect, useState, type ComponentProps } from "react";
import PokedexPageBase from "../../page-base";
import species from "@/hooks/use-species";
import { data, useLocation, useOutletContext } from "react-router";
import usePokemonColors from "@/hooks/use-pokemon-colors";
import { cn } from "@/lib/utils";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import type { PokedexOutletContext } from "@/layouts/pokedex-layout";

export default function PokedexFilterColorPage({}) {
    const location = useLocation();
    const [ currentColor, setCurrentColor ] = useState<string>(location.state?.color || undefined);
    const { data: pokemonByColor, pokemonLoading, pokemonError } = species.useSpecies(currentColor ? { color: currentColor } : undefined);
    const [ current, setCurrent ] = useState(0);
    const { setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();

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
        <PokedexPageBase name="pokedex-filter-color flex flex-col items-stretch">
            <div className="flex-1"></div>
            <ColorSelector current={current} setCurrent={setCurrent} />
        </PokedexPageBase>
    );
}

type ColorSelectorProps = ComponentProps<'div'> & {
    current: number;
    setCurrent: (value: number) => void;
};
function ColorSelector({ current, setCurrent }: ColorSelectorProps) {
    const { data, loading, error } = usePokemonColors();
    if(loading || error) return null;
    return (
        <Selector 
            current={current} 
            setCurrent={setCurrent} 
            orientation="horizontal" 
            className="h-[4cqh] py-[0.5cqh] justify-around"
        >
            { data?.results.map((color, i) => 
                <span
                    data-selected={i === current}
                    key={color.name} 
                    className={cn(
                        "aspect-square rounded-full h-full border-[1px] transition-[transform,translate,scale]",
                        "data-[selected=true]:scale-120 data-[selected=true]:-translate-y-[1cqh]"
                    )}
                    style={{ backgroundColor: color.name }}
                >
                </span>
            )}
        </Selector>
        // <div className="flex h-[4cqh] py-[.5cqh] border-white border-t-1 justify-around">
        // </div>
    );

}

type SelectorProps = ComponentProps<'div'> & {
    current: number;
    orientation: 'horizontal' | 'vertical';
    setCurrent: (value: number) => void;
};
function Selector({ current, children, orientation, setCurrent, className }: SelectorProps) {
    const { registerHandler } = usePokedexButtons();
    useEffect(() => {
        if(!registerHandler) return;
        const cleanup = registerHandler(button => {
            switch(button) {
                case 'up': {
                    if(orientation !== 'vertical') return;
                    const next = (current - 1);
                    if(next !== -1) setCurrent(next);
                }; break;
                case 'down': {
                    if(orientation !== 'vertical') return;
                    const next = (current + 1);
                    if(next !== Children.count(children)) setCurrent(next);
                }; break;
                case 'left': {
                    if(orientation !== 'horizontal') return;
                    const next = (current - 1);
                    if(next !== -1) setCurrent(next);
                }; break;
                case 'right': {
                    if(orientation !== 'horizontal') return;
                    const next = (current + 1);
                    if(next !== Children.count(children)) setCurrent(next);
                }; break;
            }
        });
        return cleanup;
    }, [ registerHandler, current, orientation, children, setCurrent ]);

    return (
        <div 
            data-orientation={orientation} 
            className={cn(
                "flex",
                "data-[orientation=vertical]:flex-col",
                className
            )}
        >
            { children }
        </div>
    );
}
