import { cn } from "@/lib/utils";
import PokedexGridNavigation from "./nav-grid";
import PokedexCarouselNavigation from "./nav-carousel";
import type { ComponentProps } from "react";

export type PokedexNavItem = {
    label: string;
    icon: any;
    to: string;
};
export type PokedexNavItems = PokedexNavItem[];

type NavLayoutProps = ComponentProps<typeof PokedexGridNavigation | typeof PokedexCarouselNavigation> & {
    variant: 'grid' | 'carousel',
    navItems: PokedexNavItems;
    className?: string;
};
export default function PokedexNavLayout({ variant = 'grid', navItems, className, ...props }: NavLayoutProps) {
    switch(variant) {
        case 'grid': 
            return <PokedexGridNavigation 
                        {...props} 
                        navItems={navItems} 
                        className={cn('nav-grid', className)} 
                    />;
        case 'carousel': 
            return <PokedexCarouselNavigation 
                        {...props} 
                        navItems={navItems} 
                        className={cn('nav-carousel', className)} 
                    />;
        default: throw new Error('PokedexNavLayout must have the variant prop defined.');
    }
}