import Pokedex from "@/components/pokedex/pokedex";
import usePokemon from "@/hooks/Pokemon";
import { Outlet, useParams } from "react-router";
import { DPadProvider } from "@/contexts/DPadContext";
import useOnline from "@/hooks/use-online";
import { WifiHigh, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";
import useDate from "@/hooks/use-date";

export default function PokedexLayout() {

    const { pokemonID } = useParams();
    const { data: pokemon } = usePokemon(pokemonID);

    return (
        <DPadProvider>
            <div className="w-[70vw] portrait:h-screen m-[0_auto] landscape:h-full flex items-center justify-center portrait:p-[1%] portrait:m-[unset] portrait:w-full">
                <Pokedex className="w-full portrait:h-full drop-shadow-black/50 drop-shadow-2xl">
                    {/* <PokedexHeader /> */}
                    <Outlet context={{ pokemon }} />
                </Pokedex>
            </div>
        </DPadProvider>
    );
}

function PokedexHeader() {
    return (
        <div className="flex justify-between pt-[0%] px-[2%] opacity-80 items-center">
            <TimeDate />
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

    return <span className="text-white font-semibold text-[1vw]">{formatted}</span>
}
