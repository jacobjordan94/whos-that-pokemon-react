import { cn } from "@/lib/utils";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

type PokedexSelectorLayoutProps = ComponentPropsWithoutRef<'div'> & {
    side: 'top' | 'left' | 'right' | 'bottom';
    selectorComponent: ReactNode;
};
const PokedexSelectorLayout = forwardRef<HTMLDivElement, PokedexSelectorLayoutProps>(
    ({side, children, selectorComponent, className, ...props}, ref) => {
        return (
            <div 
                { ...props }
                ref={ref}
                data-side={side} 
                className={cn(
                    "flex items-stretch",
                    "data-[side=right]:flex-row-reverse",
                    "data-[side=top]:flex-col",
                    "data-[side=bottom]:flex-col-reverse",
                    className,
                )}
            >   
                { selectorComponent }
                <div className="flex-1">
                    { children }
                </div>
            </div>
        );
    }
);

PokedexSelectorLayout.displayName = 'PokedexSelectorLayout';
export default PokedexSelectorLayout;