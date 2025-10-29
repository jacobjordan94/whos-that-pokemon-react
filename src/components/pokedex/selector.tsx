import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import { cn } from "@/lib/utils";
import { Children, forwardRef, useEffect, type ComponentPropsWithoutRef } from "react";

type PokedexSelectorProps = ComponentPropsWithoutRef<'div'> & {
    current: number;
    orientation: 'horizontal' | 'vertical';
    setCurrent: (value: number) => void;
};
export const Selector = forwardRef<HTMLDivElement, PokedexSelectorProps>(
    ({ current, children, orientation, setCurrent, className, ...props }, ref) => {
        const { registerHandler } = usePokedexButtons();
        useEffect(() => {
            if(!registerHandler) return;
            const cleanup = registerHandler(button => {
                switch(button) {
                    case 'up': {
                        if(orientation !== 'vertical') return;
                        const next = (current - 1);
                        if(next !== -1) setCurrent(next);
                    }; break;
                    case 'down': {
                        if(orientation !== 'vertical') return;
                        const next = (current + 1);
                        if(next !== Children.count(children)) setCurrent(next);
                    }; break;
                    case 'left': {
                        if(orientation !== 'horizontal') return;
                        const next = (current - 1);
                        if(next !== -1) setCurrent(next);
                    }; break;
                    case 'right': {
                        if(orientation !== 'horizontal') return;
                        const next = (current + 1);
                        if(next !== Children.count(children)) setCurrent(next);
                    }; break;
                }
            });
            return cleanup;
        }, [ registerHandler, current, orientation, children, setCurrent ]);

        return (
            <div 
                {...props}
                ref={ref}
                data-orientation={orientation} 
                className={cn(
                    "flex",
                    "data-[orientation=vertical]:flex-col",
                    className
                )}
            >
                { children }
            </div>
        );
    }
);

Selector.displayName = 'SelectorComponent';
