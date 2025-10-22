import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { useDPad } from "@/contexts/DPadContext";
import { PokedexPageBase } from "@/layouts/pokedex-layout";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function NotFoundPokedexPage() {

    const { registerHandler } = useDPad();
    const nav = useNavigate();

    useEffect(() => {
        if(!registerHandler) return;
        registerHandler(() => { nav('..') });
    }, [ registerHandler ]);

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