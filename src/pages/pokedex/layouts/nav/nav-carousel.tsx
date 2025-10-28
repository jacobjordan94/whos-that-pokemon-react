import type { ComponentProps } from "react";
import type { PokedexNavItems } from "./nav";
import PokedexCarouselLayout from "../carousel";
import { useNavigate } from "react-router";

type PokedexCarouselNavigationProps = ComponentProps<typeof PokedexCarouselLayout> & {
    navItems: PokedexNavItems;
};
export default function PokedexCarouselNavigation({ navItems, ...props }: PokedexCarouselNavigationProps) {
    const navigate = useNavigate();
    return (
        <PokedexCarouselLayout
            {...props}
            onChoose={index => navigate(navItems[index].to)}
            onB={() => navigate('..')}
            className="size-full"
        >
        { navItems.map((ni) =>
            <div key={ni.label} className="h-full text-center flex flex-col items-center justify-center space-y-[1.5cqh]">
                <ni.icon className="mx-auto size-[10cqw]" />
                <span>{ ni.label }</span>
            </div>
        )}
        </PokedexCarouselLayout>
    );
}
