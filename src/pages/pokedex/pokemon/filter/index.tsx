import { CaseLower, Egg, Palette, Shapes, SlidersHorizontal, Tally5, TreeDeciduous } from "lucide-react";
import type { PokedexNavItems } from "../../layouts/nav/nav";
import PokedexNavLayout from "../../layouts/nav/nav";
import PokedexPageBase from "../../page-base";

const navItems: PokedexNavItems = [
    { label: 'letter', to: 'letter', icon: CaseLower },
    { label: 'color', to: 'color', icon: Palette },
    { label: 'shape', to: 'shape', icon: Shapes },
    { label: 'generation', to: 'generation', icon: Tally5 },
    { label: 'egg group', to: 'egg', icon: Egg },
    { label: 'habitat', to: 'habitat', icon: TreeDeciduous },
    { label: 'advanced', to: 'advanced', icon: SlidersHorizontal }

];
export default function PokedexFilterPage({}) {
    return (
        <PokedexPageBase name="pokemon-filter">
            <PokedexNavLayout variant="grid" navItems={navItems} cols={3} rows={2} className="size-full" />
        </PokedexPageBase>
    );
}