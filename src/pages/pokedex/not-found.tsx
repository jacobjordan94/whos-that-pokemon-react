import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import PokedexPageBase from "./page-base";

export default function NotFoundPokedexPage() {

    const { registerHandler } = usePokedexButtons();
    const nav = useNavigate();

    useEffect(() => {
        if(!registerHandler) return;
        const cleanup = registerHandler(() => { nav('..') });
        return cleanup;
    }, [ registerHandler, nav ]);

    return (
        <PokedexPageBase name="not-found" className="flex flex-col gap-[1.5cqh] justify-center items-center max-w-[50%] m-auto">
            <X className="aspect-square size-[17.5cqw]" />
            <PokedexTypography.H6>
                Not found
            </PokedexTypography.H6>
            <PokedexTypography.XS className="text-center">
                Press any button to continue
            </PokedexTypography.XS>
        </PokedexPageBase>
    );
}