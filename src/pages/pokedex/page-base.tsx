import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type PokedexPageBaseProps = ComponentProps<'main'> & {
    layout?: 'default';
    name: string;
};
export default function PokedexPageBase({ children, className, name, layout = 'default', ...props }: PokedexPageBaseProps) {
    return (
        <main 
            {...props} data-name={name} data-layout={layout} 
            className={cn(`pokedex-base-page pokedex-page-${name} flex-1 opacity-75 pointer-events-none text-white size-full`, className)}
        >
            { children }
        </main>
    );
}