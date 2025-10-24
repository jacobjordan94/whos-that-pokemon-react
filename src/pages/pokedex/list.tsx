import { PokedexPageBase, type PokedexOutletContext } from "@/layouts/pokedex-layout";
import { useOutletContext } from "react-router";

export default function PokedexListPage({  }) {
    const { pokeList } = useOutletContext<PokedexOutletContext>();
    console.log(pokeList);
    return (
        <PokedexPageBase name="list" className="">

        </PokedexPageBase>
    );
}