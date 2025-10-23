import Pokedex from "@/components/pokedex/pokedex";
import usePokemon from "@/hooks/Pokemon";
import { Outlet, useParams } from "react-router";
import useOnline from "@/hooks/use-online";
import { WifiHigh, WifiOff } from "lucide-react";
import { type ComponentProps} from "react";
import useDate from "@/hooks/use-date";
import { cn } from "@/lib/utils";
import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { PokedexButtonProvider } from "@/contexts/pokedex-buttons";

export default function PokedexLayout() {

    const { pokemonID } = useParams();
    const { data: pokemon } = usePokemon(pokemonID);

    return (
        <PokedexButtonProvider>
            <div className="w-[70vw] portrait:h-screen m-[0_auto] landscape:h-full flex items-center justify-center portrait:p-[1%] portrait:m-[unset] portrait:w-full">
                <Pokedex className="w-full portrait:h-full drop-shadow-black/50 drop-shadow-2xl">
                    <PokedexScreen>
                        <PokedexHeader />
                        <Outlet context={{ pokemon }} />
                    </PokedexScreen>
                </Pokedex>
            </div>
        </PokedexButtonProvider>
    );
}

function PokedexHeader() {
    return (
        <div className="flex justify-between items-center opacity-75">
            <PokedexTypography.XS>
                <TimeDate />
            </PokedexTypography.XS>
            <div className="aspect-square h-full">
                <NetworkIndicator />
            </div>
        </div>
    );
}

function NetworkIndicator() {
    const online = useOnline();
    return online ? <WifiHigh className="text-white size-full" /> : <WifiOff className="animate-pulse text-destructive size-full" />;
}

function TimeDate() {
    const date = useDate();

    const day = date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
    const dayNum = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear().toString().slice(-2);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    const formatted = `${day} ${dayNum} ${month}/${year} - ${hours}:${minutes}`;

    return <span className="text-white font-semibold">{formatted}</span>
}

function PokedexScreen({ children, className }: ComponentProps<'div'>) {
    const grids = {
        scanline: "bg-[linear-gradient(0deg,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:4px_4px]",
        dot: "bg-[radial-gradient(circle,rgba(0,0,0,0.15)_1px,transparent_1px)] bg-[size:8px_8px]",
        large: "bg-[linear-gradient(0deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]",
    };
    return (
        <div className={cn("default-pokedex-screen flex flex-col size-full items-stretch relative bg-green-700 inset-shadow-black inset-shadow-sm font-['Press_Start_2P'] @container", className)}>
            { children }
            {/* Grid overlay */}
            <div className={cn("absolute inset-0 pointer-events-none z-20", grids.scanline)} />
        </div>
    );
}

type PokedexPageBaseProps = ComponentProps<'main'> & {
    layout?: 'default';
    name: string;
};
export function PokedexPageBase({ children, className, name, layout = 'default', ...props }: PokedexPageBaseProps) {
    return (
        <main 
            {...props} data-name={name} data-layout={layout} 
            className={cn(`pokedex-base-page pokedex-page-${name} flex-1 opacity-75 pointer-events-none text-white`, className)}
        >
            { children }
        </main>
    );
}
