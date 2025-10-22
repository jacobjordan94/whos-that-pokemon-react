import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { useDPad } from "@/contexts/DPadContext";
import { PokedexPageBase } from "@/layouts/pokedex-layout";
import { ArrowBigLeft, ArrowBigRight, Cog, Dog, Home } from "lucide-react";
import { useState } from "react";

export default function PokedexIndex() {

    const [ api, setApi ] = useState<CarouselApi>();
    const { registerHandler } = useDPad();
    
    const navItems = [
        { name: 'Home', route: '/', icon: Home },
        { name: 'Pokemon', route: '/pokemon/pikachu', icon: Dog },
        { name: 'Settings', route: '/settings', icon: Cog }
    ];

    registerHandler(direction => {
        switch (direction) {
            case 'left': api?.canScrollPrev() && api.scrollPrev(); break;
            case 'right': api?.canScrollNext() && api.scrollNext(); break;
        }
    });
    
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