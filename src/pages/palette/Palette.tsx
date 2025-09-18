import useColorPalette from "@/hooks/ColorPalette";
import usePokemon from "@/hooks/Pokemon";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import Palette from './Palette.components';

export default function PalettePage({ pokeList }: { pokeList: any }) {
    const { pokemonID } = useParams();
    const [pokemon, fetchPokemon] = usePokemon();
    const [currentImage, setCurrentImage] = useState<string>();
    const { error, loading, colors } = useColorPalette(currentImage);
    const [currentView, setCurrentView] = useState('rgb');

    useEffect(() => {
        fetchPokemon(pokemonID);
    }, [pokemonID]);

    return (
        <Palette.Context value={{ pokemon, currentImage, loadingColors: loading, currentColors: colors, hasError: error, pokeList }}>
            <div className="palette-page max-w-xl m-[0_auto] py-4">
                <Palette.ImageCarousel
                    onChange={image => setCurrentImage(image)}
                />
                <div className="controls flex justify-between md:mb-12">
                    <Palette.NavButton direction="prev" />
                    <Palette.ViewSelect
                        currentView={currentView}
                        onValueChange={setCurrentView}
                    />
                    <Palette.NavButton direction="next" />
                </div>
                <div className="colors-container grid grid-cols-2 md:grid-cols-3">
                    <Palette.Colors colors={colors} view={currentView} />
                </div>
            </div>
        </Palette.Context>
    );
}
