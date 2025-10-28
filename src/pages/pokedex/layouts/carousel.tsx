import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import type { PokedexOutletContext } from "@/layouts/pokedex-layout";
import { cn } from "@/lib/utils";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { Children, useEffect, useState, type ComponentProps } from "react";
import { useOutletContext } from "react-router";

type PokedexCarouselLayoutProps = ComponentProps<typeof Carousel> & {
    onChoose?: (value: number) => void;
    onB?: () => void;
    navUI?: boolean;
    showControls?: boolean;
}
export default function PokedexCarouselLayout({ children, orientation = 'horizontal', onChoose, onB, navUI = true, showControls = true, ...props }: PokedexCarouselLayoutProps) {
    const [ api, setApi ] = useState<CarouselApi>();
    const { registerHandler } = usePokedexButtons();
    const { setFooterDisplay, setFooterControls } = useOutletContext<PokedexOutletContext>();
    const [ selected, setSelected ] = useState(0);

    useEffect(() => {
        if(!api) return;
        const cleanup = registerHandler(button => {
            console.log(button, orientation);
            switch(button) {
                case 'up':  if(orientation !== 'vertical') break;
                case 'left': api.canScrollPrev() && api.scrollPrev(); setSelected(api.selectedScrollSnap()); break;
                case 'down': if(orientation !== 'vertical') break;
                case 'right': api.canScrollNext() && api.scrollNext(); setSelected(api.selectedScrollSnap()); break;

                case 'a':  {
                    onChoose && onChoose(api.selectedScrollSnap());
                } break;
                case 'b': onB && onB(); break;
            }
        });
        return cleanup;
    }, [ api, registerHandler, orientation, onChoose, onB ]);

    if(showControls) {
        useEffect(() => {
            if(!setFooterControls || !setFooterDisplay || !orientation) return;
            setFooterControls([
                { label: 'navigate', buttons: orientation === 'horizontal' ? ['left', 'right'] : ['up', 'down'] },
                { label: 'select', buttons: ['a'] }
            ]);
            setFooterDisplay('controls');
        }, [ setFooterDisplay, setFooterControls, orientation ]);
    }

    return (
        <Carousel {...props} setApi={setApi} orientation={orientation} className="size-full *:size-full">
            <CarouselContent className="size-[inherit]">
            { Children.toArray(children).map((pci, i) => 
                <CarouselItem 
                    data-selected={selected === i} 
                    className="size-[inherit] duration-200 transition-opacity opacity-0 data-[selected=true]:opacity-100" 
                    key={i}
                >
                    { pci }
                </CarouselItem>
            )}
            </CarouselContent>
            { navUI &&
                <>
                    <CarouselNext data-orientation={orientation} 
                        className={cn(
                            "bg-transparent border-0 max-size-[10cqw]! size-[5cqw]!",
                            "data-[orientation=horizontal]:-right-[3cqw]",
                            "data-[orientation=vertical]:bottom-[2.5cqw]",
                        )}
                    >
                        <ArrowBigRight className="fill-white size-full" />
                    </CarouselNext>
                    <CarouselPrevious data-orientation={orientation} 
                        className={cn(
                            "bg-transparent border-0 max-size-[9cqw]! size-[5cqw]!",
                            "data-[orientation=horizontal]:-left-[3cqw]",
                            "data-[orientation=vertical]:top-[1.5cqw]"
                        )}
                    >
                        <ArrowBigLeft className="fill-white size-full" />
                    </CarouselPrevious>
                </>

            }
        </Carousel>
    );
}