import { cn } from '@/lib/utils';
import Primitives from './pokedex-primitives.components';
import { usePokedexButtons } from '@/contexts/pokedex-buttons';

export default function Pokedex({ className, children }: any) {
    const { onPokedexButton } = usePokedexButtons();

    return (
        <Primitives.Base className={cn("flex", className)}>
            <Primitives.LeftPanel className="flex-1/2 portrait:hidden" />
            <Primitives.RightPanel className="flex-1/2 portrait:flex-1" onPokedexButton={onPokedexButton}>
                { children }
            </Primitives.RightPanel>
        </Primitives.Base>
    );
}