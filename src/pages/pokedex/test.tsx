import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { PokedexPageBase } from "@/layouts/pokedex-layout";

export default function PokedexTestPage({}) {
    return (
        <PokedexPageBase name="test">
            <PokedexTypography.H1>Test - H1</PokedexTypography.H1>
            <PokedexTypography.H2>Test - H2</PokedexTypography.H2>
            <PokedexTypography.H3>Test - H3</PokedexTypography.H3>
            <PokedexTypography.H4>Test - H4</PokedexTypography.H4>
            <PokedexTypography.H5>Test - H5</PokedexTypography.H5>
            <PokedexTypography.H6>Test - H6</PokedexTypography.H6>
            <PokedexTypography.Large>Test - Large</PokedexTypography.Large>
            <PokedexTypography.MD>Test - MD</PokedexTypography.MD>
            <PokedexTypography.SM>Test - SM</PokedexTypography.SM>
            <PokedexTypography.XS>Test - XS</PokedexTypography.XS>
        </PokedexPageBase>
    );
}