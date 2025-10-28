import { Cog, Dog, Home } from "lucide-react";
import PokedexPageBase from "./page-base";
import type { PokedexNavItems } from "./layouts/nav/nav";
import PokedexCarouselNavigation from "./layouts/nav/nav-carousel";

export default function PokedexIndex() {
    
    const navItems: PokedexNavItems = [
        { label: 'Home', to: '/', icon: Home },
        { label: 'Pokemon', to: '/pokemon', icon: Dog },
        { label: 'Settings', to: '/settings', icon: Cog }
    ];

    return (
        <PokedexPageBase name="home" className="text-white w-[70cqw] m-auto">
            <PokedexCarouselNavigation navItems={navItems} />
        </PokedexPageBase>
    );
}
