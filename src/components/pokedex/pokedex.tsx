import { cn } from '@/lib/utils';
import Primitives from './pokedex-primitives.components';
import { useDPad } from '@/contexts/DPadContext';

export default function Pokedex({ className, children }: any) {
    const { onDPad } = useDPad();

    return (
        <Primitives.Base className={cn("flex", className)}>
            <Primitives.LeftPanel className="flex-1/2 portrait:hidden" />
            <Primitives.RightPanel className="flex-1/2 portrait:flex-1" onDPad={onDPad}>
                { children }
            </Primitives.RightPanel>
        </Primitives.Base>
    );
}