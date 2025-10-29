import Pokedex from "@/components/pokedex/pokedex";
import usePokemon from "@/hooks/Pokemon";
import { Outlet, useNavigate, useParams } from "react-router";
import useOnline from "@/hooks/use-online";
import { AlertCircle, WifiHigh, WifiOff } from "lucide-react";
import { useEffect, useState, type ComponentProps} from "react";
import useDate from "@/hooks/use-date";
import { cn } from "@/lib/utils";
import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { PokedexButtonProvider, usePokedexButtons } from "@/contexts/pokedex-buttons";
import { ButtonPressProvider } from "@/contexts/button-press-context";
import { ErrorBoundary } from "@/components/error-boundary";
import type { Pokemon, PokemonListResponse } from "@/types/Pokemon";
import { Separator } from "@/components/ui/separator";
import { getIcon } from "@/components/pokedex-icons";
import PokedexPageBase from "@/pages/pokedex/page-base";
import useKeyboardControls from "@/hooks/use-keyboard-controls";

export type PokedexButton = 'a' | 'b' | 'start' | 'select' | 'up' | 'down' | 'left' | 'right';
export type PokedexControl = { buttons: PokedexButton[], label: string };
export type PokedexControls = PokedexControl[];

type PokedexLayoutProps = ComponentProps<'div'> & {
    pokeList: PokemonListResponse,
};
export default function PokedexLayout({ pokeList }: PokedexLayoutProps) {

    const { pokemonID } = useParams();
    const { data: pokemon } = usePokemon(pokemonID);
    const [ footerDisplay, setFooterDisplay ] = useState<'hidden' | 'controls'>('controls');
    const [ footerControls, setFooterControls ] = useState<PokedexControls>();

    const outletContext: PokedexOutletContext = { pokemon, setFooterDisplay, setFooterControls, pokeList };

    return (
        <PokedexButtonProvider>
            <ButtonPressProvider>
                <KeyboardControlsWrapper>
                    <div className="w-[80vw] portrait:h-screen m-[0_auto] landscape:h-full flex items-center justify-center portrait:p-[1%] portrait:m-[unset] portrait:w-full">
                        <Pokedex className="w-full portrait:h-full drop-shadow-black/50 drop-shadow-2xl">
                            <PokedexScreen className="text-shadow-xs text-shadow-black">
                                <ErrorBoundary fallback={({ error, reset }) => <ErrorScreen error={error} handleReset={reset} />}>
                                    <PokedexHeader />
                                    <div className="flex-1 overflow-auto">
                                        <Outlet context={outletContext} />
                                    </div>
                                    <PokedexFooter display={ footerDisplay } controls={footerControls} />
                                </ErrorBoundary>
                            </PokedexScreen>
                        </Pokedex>
                    </div>
                </KeyboardControlsWrapper>
            </ButtonPressProvider>
        </PokedexButtonProvider>
    );
}

function KeyboardControlsWrapper({ children }: { children: React.ReactNode }) {
    useKeyboardControls();
    return <>{children}</>;
}

export type PokedexOutletContext = {
    pokemon?: Pokemon | undefined | null;
    setFooterDisplay: (value: 'hidden' | 'controls') => void;
    setFooterControls: (value: PokedexControls) => void;
    pokeList: PokemonListResponse;
};

function PokedexHeader() {
    return (
        <div className="flex justify-between items-center opacity-75 border-b-1">
            <PokedexTypography.XS>
                <TimeDate />
            </PokedexTypography.XS>
            <div className="aspect-square h-full">
                <NetworkIndicator />
            </div>
        </div>
    );
}

type PokedexFooterProps = ComponentProps<'div'> & {
    controls?: PokedexControls;
    display: 'hidden' | 'controls';
    controlSeparators?: boolean;
};
function PokedexFooter({ controls, className, display = 'controls', controlSeparators = false, ...props }: PokedexFooterProps) {
    const Controls = () => controls?.map(control => {
        const Icon = getIcon(control);
        return (
            <PokedexTypography.XS2 asChild key={control.label}>
                <div className="control inline-flex space-x-[1cqw] ps-[1cqw] py-[0.5cqw]">
                { !Icon && control.buttons.map(button => {
                    return <span className="uppercase w-auto" key={`${control.label}-${button}`}>{ button }</span>
                })}
                { Icon &&
                    <Icon className="size-4 h-full" />
                }
                    <span className="capitalize my-auto">{ control.label }</span>
                    { controlSeparators && <Separator orientation="vertical" className="text-white bg-white" /> }
                </div>
            </PokedexTypography.XS2>
        ); 
    });
    return (
        <div {...props} data-display={display} className={cn("pokedex-footer group data-[display=hidden]:hidden border-t-1 border-white opacity-75 py-[0.1cqh]", className)}>
            <div className="pokedex-footer-controls hidden group-data-[display=controls]:flex justify-evenly text-white">
                <Controls />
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

type ErrorScreenProps = ComponentProps<'div'> & {
    error: Error | null;
    handleReset: () => void;
};
function ErrorScreen({ error, handleReset, ...props }: ErrorScreenProps) {
    const { registerHandler } = usePokedexButtons();
    const navigate = useNavigate();
    useEffect(() => {
        if(!registerHandler || !navigate) return;
        const cleanup = registerHandler(() => {
            navigate('/pokedex');
            handleReset();
        });
        return cleanup;
    }, [ registerHandler, navigate, handleReset ]);

    return (
        <PokedexPageBase {...props} name="error" className="size-full w-[70cqw] m-auto text-white py-[4cqw] flex flex-col items-stretch">
            <PokedexTypography.H4 className="flex-1 text-destructive">
                Uh-oh!
            </PokedexTypography.H4>
            <PokedexTypography.SM className="text-center flex-1">
                Click any button to try again.
            </PokedexTypography.SM>
            {  error?.message &&
                <PokedexTypography.XS>
                    <span className="text-destructive">Error:</span> { error?.message }
                </PokedexTypography.XS>
            }
            <div className="flex gap-[4cqw] items-center">
                <AlertCircle className="size-[20cqw]"></AlertCircle>
                <PokedexTypography.XS2 className="font-semibold">
                    If the issue persists, return this device to Professor Oak in Palette Town.
                </PokedexTypography.XS2>
            </div>
        </PokedexPageBase>
    );
}
