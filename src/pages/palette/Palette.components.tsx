import AppImage from "@/components/Image";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { cn, rgbToHex } from "@/lib/utils";
import type { PokemonListResponse } from "@/types/Pokemon";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from 'react-router';

type PaletteContext = { pokemon: any, currentImage: string, loadingColors: boolean, currentColors: number[][], hasError: boolean, pokeList: PokemonListResponse };
const Context = createContext<Partial<PaletteContext>>({});

function Color({ ...props }) {
    const [copied, setCopied] = useState(false);
    const colorString = props.view === 'hex'
        ? rgbToHex(props.color[0], props.color[1], props.color[2]).toUpperCase()
        : props.view === 'rgba'
        ? `rgba(${props.color[0]}, ${props.color[1]}, ${props.color[2]}, ${props.color[3]})`
        : `rgb(${props.color[0]}, ${props.color[1]}, ${props.color[2]})`;

    const handleClick = () => {
        navigator.clipboard.writeText(colorString);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="palette-color">
            <div
                onClick={handleClick}
                className="group color-container cursor-pointer transition-all duration-300 rounded-lg overflow-hidden border-2 border-transparent hover:border-primary/50 hover:scale-105 hover:shadow-xl relative"
            >
                <AspectRatio
                    className="transition-all duration-300"
                    ratio={1}
                    style={{ backgroundColor: `rgba(${props.color[0]},${props.color[1]},${props.color[2]},${props.color[3]})` }}
                />
                {copied && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white text-sm font-semibold">
                        Copied!
                    </div>
                )}
                <ColorValues rgba={props.color} view={props.view} />
            </div>
        </div>
    );
}

function Colors({ ...props }) {
    if(props.colors) {
        return props.colors.map((color: string, i: number) => <Color key={i} view={props.view} color={color} />)
    }
}

function ColorValues({ rgba: [ r, g, b, a ], view = 'rgb' }: {rgba: number[], view: 'rgb' | 'rgba' | 'hex' }) {
    return (
        <div data-view={view} className="palette-colors group text-center *:hidden text-xs py-3 px-2 bg-background/95 backdrop-blur-sm font-mono">
            <div className="color rgb group-data-[view=rgb]:block" >
                { `rgb(${r}, ${g}, ${b})` }
            </div>
            <div className="color rgba group-data-[view=rgba]:block">
                { `rgba(${r}, ${g}, ${b}, ${a})` }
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
            <SelectTrigger className="w-[180px]">
                <SelectValue className="w-full uppercase font-mono">{ props.currentView }</SelectValue>
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="rgb" className="font-mono">RGB</SelectItem>
                    <SelectItem value="rgba" className="font-mono">RGBA</SelectItem>
                    <SelectItem value="hex" className="font-mono">HEX</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}

function Image({...props}) {
    return (
        <AspectRatio ratio={1}>
            <AppImage {...props} loader={<>LOADING!!!</>}/>
        </AspectRatio>
    );
}

type ImageCarouselProps = {
    onChange: (value: string) => void;
    className: string;
};
function ImageCarousel({ onChange, className }: ImageCarouselProps) {
    const [api, setApi] = useState<CarouselApi | null>(null);
    const { pokemon } = useContext(Context);

    useEffect(() => {
        if (!api) return;

        const handleSelect = () => {
            const index = api.selectedScrollSnap();
            onChange(images[index]);
        };

        api.on("select", handleSelect);

        // Fire once initially to sync
        handleSelect();

        return () => {
            api.off("select", handleSelect);
        };
    }, [api, pokemon, onChange]);

    const images = useMemo(() => {
        if (!pokemon) return [];
        return [
            pokemon.sprites.front_default,
            pokemon.sprites.back_default,
            pokemon.sprites.versions['generation-i']['red-blue'].front_default,
            pokemon.sprites.versions['generation-i']['red-blue'].back_default,
        ].filter(Boolean);
    }, [pokemon]);

    return (
        <Carousel opts={{ loop: true }} setApi={setApi} className={cn(className)}>
            <CarouselContent>
                {images.map((image, index) => (
                    <CarouselItem key={index} className="p-6">
                        <div className="rounded-xl p-6">
                            <div className="rounded-xl inset-shadow-sm inset-shadow-black border-neutral-500 border-3 bg-radial from-black/30 via-black/20 to-black/50">
                                <Image
                                    src={image}
                                    alt=""
                                    className="image-rendering-pixelated size-full"
                                />
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
}

type NavButtonProps = { direction: 'prev' | 'next'};
function NavButton({ direction }: NavButtonProps) {
    const { pokeList, pokemon } = useContext(Context);
    const [link, setLink] = useState<string | undefined>();
    const navigate = useNavigate();

    useEffect(() => {
        if (!(direction && pokemon?.id > -1 && pokeList)) return;
        const d = direction === 'prev' ? -2 : 0;
        const newIndex = pokemon.id + d;

        if (newIndex >= 0 && newIndex < pokeList.count) {
            setLink(pokeList.results[newIndex].name);
        } else {
            setLink(undefined);
        }
    }, [direction, pokemon, pokeList]);

    const handleClick = () => {
        if (link) navigate(`../${link}`, { relative: 'path' });
    };

    if (!link) return <div className="w-32" />;
    return (
        <Button
            onClick={handleClick}
            variant="outline"
            disabled={!link}
            className="nav-button capitalize min-w-32"
            aria-label={direction === 'prev' ? 'Go to previous Pokémon' : 'Go to next Pokémon'}
        >
            {direction === 'prev' ? `← ${link}` : `${link} →`}
        </Button>
    );
}


export default { 
    Color, Colors, ColorValues, NavButton,
    ViewSelect, Image, ImageCarousel,
    Context
};