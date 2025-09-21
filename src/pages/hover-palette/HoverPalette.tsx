import { AspectRatio } from "@/components/ui/aspect-ratio";
import useColorPalette from "@/hooks/ColorPalette";
import usePokemon from "@/hooks/Pokemon";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function HoverPalette() {
    const { pokemonID } = useParams();
    const [pokemon, fetchPokemon] = usePokemon();
    const [currentImage, setCurrentImage] = useState<string>();
    const [rows, setRows] = useState<number>();
    const [hoveredColorId, setHoveredColorId] = useState<string>("");

    const { error, colors } = useColorPalette(currentImage, false);

    useEffect(() => {
        fetchPokemon(pokemonID);
    }, [pokemonID]);

    useEffect(() => {
        if (!pokemon) return;
        setCurrentImage(pokemon.sprites.front_default);
    }, [pokemon]);

    useEffect(() => {
        if (!colors) return;
        setRows(Math.sqrt(colors.length));
    }, [colors]);

    const getColorId = (color: number[]) =>
        `r${color[0]}g${color[1]}b${color[2]}a${color[3]}`;

    return (
        !error &&
        rows && (
            <div className="hover-palette-page">
                <AspectRatio ratio={1}>
                    <div
                        className="grid h-full"
                        style={{
                            gridTemplateRows: `repeat(${rows}, 1fr)`,
                            gridTemplateColumns: `repeat(${rows}, 1fr)`,
                        }}
                        data-hover-color-id={hoveredColorId}
                    >
                        {/* Dynamically injected CSS for matching color */}
                        <style>
                            {hoveredColorId &&
                                `[data-hover-color-id="${hoveredColorId}"] [data-color-id="${hoveredColorId}"] {
                                    transform: scale(2);
                                    z-index: 10;
                                }`}
                        </style>

                        {colors?.map((color, i) => (
                            <Pixel
                                key={i}
                                color={color}
                                colorId={getColorId(color)}
                                onHover={setHoveredColorId}
                            />
                        ))}
                    </div>
                </AspectRatio>
            </div>
        )
    );
}

function Pixel({
    color,
    colorId,
    onHover,
}: {
    color: number[];
    colorId: string;
    onHover: (colorId: string) => void;
}) {
    return (
        <AspectRatio
            data-color-id={colorId}
            className="cursor-pointer transition-transform border- border-black"
            style={{
                backgroundColor: `rgba(${color[0]},${color[1]},${color[2]},${color[3]})`,
            }}
            onMouseEnter={() => onHover(colorId)}
            onMouseLeave={() => onHover("")}
        />
    );
}
