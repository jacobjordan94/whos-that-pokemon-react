import AppImage from "@/components/Image";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { rgbToHex } from "@/lib/utils";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from 'react-router';

type PaletteContext = { pokemon: any, currentImage: string, loadingColors: boolean, currentColors: number[][], hasError: boolean, pokeList: any };
const Context = createContext<Partial<PaletteContext>>({});

function Color({ ...props }) {
    return (
        <div className="palette-color px-4">
            <div className="group color-container cursor-pointer transition-[scale_translate] rounded-md overflow-hidden shadow-black hover:scale-110 hover:shadow-md hover:-translate-y-8">
                <AspectRatio className="transition-[border-radius] rounded-b-md group-hover:rounded-b-none" ratio={ 1 } style={{ backgroundColor: `rgba(${props.color[0]},${props.color[1]},${props.color[2]},${props.color[3]})` }} />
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
        <div data-view={view} className="palette-colors group text-center *:hidden text-xs py-2 px-0.5">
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

function Image({...props}) {
    return (
        <AspectRatio ratio={1}>
            <AppImage {...props} loader={<>LOADING!!!</>}/>
        </AspectRatio>
    );
}

type ImageCarouselProps = {
    onChange: (value: string) => void;
};
function ImageCarousel({ onChange }: ImageCarouselProps) {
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
        <Carousel opts={{ loop: true }} setApi={setApi}>
            <CarouselContent>
                {images.map((image, index) => (
                    <CarouselItem key={index}>
                        <Image
                            src={image}
                            alt=""
                            className="w-full h-full image-rendering-pixelated"
                        />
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

    if (!link) return null;
    return (
        <Button 
            onClick={handleClick} variant="link" 
            disabled={!link} className="nav-button"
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