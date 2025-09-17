import usePokemon from "@/hooks/Pokemon";
import { extractColors, rgbToHex } from "@/lib/utils";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function PalettePage() {
    const { pokemonID } = useParams();
    const [ pokemon, fetchPokemon ] = usePokemon();
    const [ pokemonImage, setPokemonImage ] = useState<string>();
    const [ palette, setPalette ] = useState<number[][]>();
    const [ currentView, setCurrentView ] = useState('rgb');

    useEffect(() => {
        fetchPokemon(pokemonID);
    }, [ pokemonID ]);

    useEffect(() => {
        if(!pokemon) return;
        const image = pokemon.sprites.front_default;
        setPokemonImage(image);
    }, [ pokemon ]);

    useEffect(() => {
        if(!pokemonImage) return;
        extractColors(pokemonImage).then(p => setPalette(p));
    }, [ pokemonImage ])

    const Colors = ({ ...props }) => Array.from([...(palette || [])])
        .map((color, i) => <PaletteColor key={i} view={props.view} color={color} />)

    return (
        <div className="palette-page max-w-xl m-[0_auto]">
            <AspectRatio ratio={ 1 }>
                <img src={ pokemonImage } className="w-full h-full object-cover image-rendering-pixelated " alt="" />
            </AspectRatio>
            <div className="controls py-6">
                <ViewSelect currentView={currentView} onValueChange={setCurrentView} />
            </div>
            <div className="colors-container grid grid-cols-2 md:grid-cols-3">
                <Colors view={currentView} />
            </div>
        </div>
    );
}

function PaletteColor({ ...props }) {
    return (
        <div className="palette-color px-4">
            <div className="group color-container cursor-pointer transition-[scale_translate] rounded-md overflow-hidden shadow-black hover:scale-110 hover:shadow-md hover:-translate-y-8">
                <AspectRatio className="transition-[border-radius] rounded-b-md group-hover:rounded-b-none" ratio={ 1 } style={{ backgroundColor: `rgb(${props.color[0]},${props.color[1]},${props.color[2]})` }} />
                <PaletteColors rgb={props.color} view={props.view} />
            </div>
        </div>
    );
}

function PaletteColors({ rgb: [ r, g, b ], view = 'rgb' }: {rgb: number[], view: 'rgb' | 'rgba' | 'hex' }) {
    return (
        <div data-view={view} className="palette-colors group text-center *:hidden text-xs py-2 px-0.5">
            <div className="color rgb group-data-[view=rgb]:block" >
                { `rgb(${r}, ${g}, ${b})` }
            </div>
            <div className="color rgba group-data-[view=rgba]:block">
                { `rgba(${r}, ${g}, ${b}, 255)` }
            </div>
            <div className="color hex group-data-[view=hex]:block">
                { rgbToHex(r, g, b).toUpperCase() }
            </div>
        </div>
    );
}

function ViewSelect({...props}) {
    return (
        <Select onValueChange={props.onValueChange} value={ props.currentView }>
            <SelectTrigger>
                <SelectValue className="w-full">{ props.currentView }</SelectValue>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="rgb">rgb</SelectItem>
                    <SelectItem value="rgba">rgba</SelectItem>
                    <SelectItem value="hex">hex</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
