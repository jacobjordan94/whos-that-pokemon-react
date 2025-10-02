import useColorPalette from "@/hooks/ColorPalette";
import { useState } from "react";
import { useOutletContext } from "react-router";
import Palette from './Palette.components';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PokemonNameFormatted from "@/components/pokemon-name";

export default function PalettePage() {
    const { pokemon, pokeList } = useOutletContext<any>();
    const [currentImage, setCurrentImage] = useState<string>();
    const { error, colors } = useColorPalette(currentImage);
    const [currentView, setCurrentView] = useState('rgb');

    return (
        <Palette.Context value={{ pokemon, currentImage, loadingColors: !Boolean(pokemon), currentColors: colors, hasError: error, pokeList }}>
            <div className="palette-page max-w-7xl m-[0_auto] py-8 md:px-4 font-['Press_Start_2P'] flex flex-col gap-8 md:flex-row md:max-h-full">
                <div className="col-2 md:flex-[1] md:min-w-0 space-y-8">
                {/* Header Section */}
                {pokemon && (
                    <div className="text-center space-y-2">
                        <h1 className="text-lg md:text-3xl font-bold capitalize text-white">
                            <PokemonNameFormatted>
                                {pokemon.name}
                            </PokemonNameFormatted>
                        </h1>
                        <div className="md:text-base flex justify-center gap-2 flex-wrap">
                            <Badge variant="secondary">#{pokemon.id}</Badge>
                            {pokemon.types?.map((type: any) => (
                                <Badge key={type.type.name} variant="outline" className="capitalize">
                                    {type.type.name}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {/* Image Carousel Card */}
                {/* <Card className="overflow-hidden">
                    <CardContent className="p-6"> */}
                        <Palette.ImageCarousel
                            onChange={image => setCurrentImage(image)}
                            className="max-w-full"
                        />
                    {/* </CardContent> */}
                {/* </Card> */}

                {/* Controls */}
                <div className="controls flex flex-col md:flex-row justify-between items-center gap-4">
                    <Palette.NavButton direction="prev" />
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Color Format:</span>
                        <Palette.ViewSelect
                            currentView={currentView}
                            onValueChange={setCurrentView}
                        />
                    </div>
                    <Palette.NavButton direction="next" />
                </div>

                </div>
                <div className="bg-white md:bg-transparent md:flex-[2] md:min-w-0">
                    {/* Color Palette Card */}
                    <Card className="bg-transparent md:bg-white md:flex-[2] md:min-w-0">
                        <CardHeader>
                            <CardTitle>Color Palette</CardTitle>
                            <CardDescription>
                                Extracted colors from the selected sprite
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="md:overflow-scroll">
                            <div className="colors-container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 overflow-scroll">
                                <Palette.Colors colors={colors} view={currentView} />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Palette.Context>
    );
}
