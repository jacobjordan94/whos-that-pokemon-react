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

    const pokemonImages = useMemo(() => {
        if (!pokemon) return [];
        return [
            pokemon.sprites.front_default,
            pokemon.sprites.back_default,
            pokemon.sprites.versions['generation-i']['red-blue'].front_default,
            pokemon.sprites.versions['generation-i']['red-blue'].back_default,
        ].filter(Boolean);
    }, [pokemon]);

    return (
        <Palette.Context value={{ pokemon, currentImage, loadingColors: loading, currentColors: colors, hasError: error, pokeList }}>
            <div className="palette-page max-w-xl m-[0_auto]">
                <Palette.ImageCarousel
                    images={pokemonImages}
                    onChange={image => setCurrentImage(image)}
                />
                <div className="controls py-6">
                    <Palette.ViewSelect
                        currentView={currentView}
                        onValueChange={setCurrentView}
                    />
                    <Palette.NavButton direction="prev" />
                    <Palette.NavButton direction="next" />
                </div>
                <div className="colors-container grid grid-cols-2 md:grid-cols-3">
                    <Palette.Colors colors={colors} view={currentView} />
                </div>
            </div>
        </Palette.Context>
    );
}
