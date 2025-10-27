import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import { type PokedexOutletContext } from "@/layouts/pokedex-layout";
import { ArrowBigLeft, ArrowBigRight, Cog, Dog, Home } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import PokedexPageBase from "./page-base";

export default function PokedexIndex() {

    const { setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();
    const [ api, setApi ] = useState<CarouselApi>();
    const { registerHandler } = usePokedexButtons();
    const navigate = useNavigate();
    
    const navItems = [
        { name: 'Home', route: '/', icon: Home },
        { name: 'Pokemon', route: '/pokemon', icon: Dog },
        { name: 'Settings', route: '/settings', icon: Cog }
    ];

    useEffect(() => {
        if(!setFooterControls  || !setFooterDisplay) return;
        setFooterControls([
            { label: 'navigate', buttons: ['left', 'right'] }, 
            { label: 'select', buttons: ['a'] }, 
        ]);
        setFooterDisplay('controls');
    }, [ setFooterControls, setFooterDisplay ]);

    useEffect(() => {
        if(!registerHandler || !api) return;
        registerHandler(button => {
            switch (button) {
                case 'left': api?.canScrollPrev() && api.scrollPrev(); break;
                case 'right': api?.canScrollNext() && api.scrollNext(); break;
                case 'a': {
                    const i = api?.selectedScrollSnap();
                    const route = navItems[i].route;
                    navigate(route);
                    break;
                }
            }
        });
    }, [ registerHandler, api ]);

    
    return (
        <PokedexPageBase name="home" className="text-white w-[70%] m-auto">
            <Carousel setApi={setApi} className="h-full *:h-full">
                <CarouselContent className="h-full">
                {   navItems.map(ni => 
                        <CarouselItem className="h-full flex flex-col items-center justify-center gap-[15%]" key={ni.name}>
                            <ni.icon className="size-[25%]" />
                            { ni.name }
                        </CarouselItem>
                )}
                </CarouselContent>
                <CarouselNext className="transition-opacity duration-500 -right-[10%] aspect-square bg-transparent border-0 size-[15%] disabled:opacity-0">
                    <ArrowBigRight className="fill-white size-full" />
                </CarouselNext>
                <CarouselPrevious className="transition-opacity duration-500 -left-[10%] aspect-square bg-transparent border-0 size-[15%] disabled:opacity-0">
                    <ArrowBigLeft className="fill-white size-full"/>
                </CarouselPrevious>
            </Carousel>
        </PokedexPageBase>
    );
}