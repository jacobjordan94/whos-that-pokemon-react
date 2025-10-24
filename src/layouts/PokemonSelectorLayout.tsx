import { Button } from "@/components/ui/button";
import usePokemon from "@/hooks/Pokemon";
import type { PokemonListResponse } from "@/types/Pokemon";
import { useEffect, useState, type ComponentProps } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router";

type PokemonSelectorLayoutProps = ComponentProps<'div'> & {
    pokeList: PokemonListResponse;
};
export default function PokemonSelectorLayout({ pokeList }: PokemonSelectorLayoutProps) {
    const { pokemonID } = useParams();
    const { data: pokemon } = usePokemon(pokemonID);

    return (
        <div className="poke-selector-layout h-screen flex flex-col items-stretch">
            <div className="poke-selector-layout-content flex-grow overflow-auto">
                <Outlet context={{pokemon, pokeList}} />
            </div>
            <div className="poke-selector">
                <footer>
                    <NavButton pokeList={pokeList} pokemon={pokemon} direction="prev" />
                    <NavButton pokeList={pokeList} pokemon={pokemon} direction="next" className="float-end" />
                </footer>
            </div>
        </div>
    );
}

type NavButtonProps = { direction: 'prev' | 'next', pokemon: any, pokeList: PokemonListResponse, className?: string};
function NavButton({ pokemon, pokeList, direction, className = '' }: NavButtonProps) {
    const [link, setLink] = useState<string | undefined>();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { pokemonID } = useParams();

    useEffect(() => {
        if (!(direction && pokemon?.id > -1 && pokeList)) return;
        const d = direction === 'prev' ? -2 : 0;
        const newIndex = pokemon.id + d;

        if (newIndex >= 0 && newIndex < pokeList.count) {
            setLink(pokeList.results[newIndex].name);
        } else {
            setLink(undefined);
        }
    }, [direction, pokemon, pokeList]);

    const handleClick = () => {
        if (link && pokemonID) {
            const newPath = pathname.replace(pokemonID, link);
            navigate(newPath);
        }
    };

    if (!link) return null;

    return (
        <Button 
            onClick={handleClick}
            variant="link"
            disabled={!link}
            className={"pkmn-nav-button " + className}
            aria-label={direction === 'prev' ? 'Go to previous Pokémon' : 'Go to next Pokémon'}
        >
            {direction === 'prev' ? `← ${link}` : `${link} →`}
        </Button>
    );
}
