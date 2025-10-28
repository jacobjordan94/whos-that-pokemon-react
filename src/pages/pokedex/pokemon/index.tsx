import { ChartGantt, Filter, Grid2X2, List, X } from "lucide-react";
import PokedexNavLayout, { type PokedexNavItems } from "../layouts/nav/nav";
import PokedexPageBase from "../page-base";

export default function PokemonIndex({}) {
    const navItems: PokedexNavItems = [
        { label: 'list', to: 'list', icon: List },
        { label: 'grid', to: 'grid', icon: Grid2X2 },
        { label: 'detailed', to: 'detailed', icon: ChartGantt },
        { label: 'filter', to: 'filter', icon: Filter },
        { label: 'back', to: '..', icon: X },
    ];

    return (
        <PokedexPageBase name="pokemon-index">
            <PokedexNavLayout variant="grid" navItems={navItems} className="size-full" />
        </PokedexPageBase>
    );
}