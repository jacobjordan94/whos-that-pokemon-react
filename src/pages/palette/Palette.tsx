import useColorPalette from "@/hooks/ColorPalette";
import usePokemon from "@/hooks/Pokemon";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Palette from './Palette.components';

export default function PalettePage() {
    const { pokemonID } = useParams();
    const [ pokemon, fetchPokemon ] = usePokemon();
    const [ pokemonImage, setPokemonImage ] = useState<string>();
    const { error, loading, colors } = useColorPalette(pokemonImage);
    const [ currentView, setCurrentView ] = useState('rgb');

    useEffect(() => {
        fetchPokemon(pokemonID);
    }, [ pokemonID ]);

    useEffect(() => {
        if(!pokemon) return;
        const image = pokemon.sprites.front_default;
        setPokemonImage(image);
    }, [ pokemon ]);

    const Colors = ({ ...props }) => (colors && !error) && Array.from([...(colors || [])])
        .map((color, i) => <Palette.Color key={i} view={props.view} color={color} />)

    return ( !loading &&
        <div className="palette-page max-w-xl m-[0_auto]">
            <AspectRatio ratio={ 1 }>
                <img src={ pokemonImage } className="w-full h-full object-cover image-rendering-pixelated " alt="" />
            </AspectRatio>
            <div className="controls py-6">
                <Palette.ViewSelect currentView={currentView} onValueChange={setCurrentView} />
            </div>
            <div className="colors-container grid grid-cols-2 md:grid-cols-3">
                <Colors view={currentView} />
            </div>
        </div>
    );
}

