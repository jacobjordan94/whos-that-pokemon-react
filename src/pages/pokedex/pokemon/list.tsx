import PokeImage from "@/components/poke-image";
import { PKDXUI } from "@/components/pokedex-icons";
import PokedexTypography from "@/components/pokedex/pokedex-typography";
import { PokemonId } from "@/components/pokemon-id";
import PokemonNameFormatted from "@/components/pokemon-name";
import { Item, ItemContent } from "@/components/ui/item";
import { usePokedexButtons } from "@/contexts/pokedex-buttons";
import usePokemon from "@/hooks/Pokemon";
import { type PokedexOutletContext } from "@/layouts/pokedex-layout";
import type { NamedAPIResource, PokemonListResponse } from "@/types/Pokemon";
import { useEffect, useState, type ComponentProps } from "react";
import { useNavigate, useOutletContext } from "react-router";
import PokedexPageBase from "../page-base";

export default function PokedexListPage({  }) {
    const { pokeList, setFooterControls, setFooterDisplay } = useOutletContext<PokedexOutletContext>();
    const { registerHandler } = usePokedexButtons();
    const [ currentPokemon, setCurrentPokemon ] = useState<number>(0);
    const [ page, setPage ] = useState(1);
    const navigate = useNavigate();
    const limit = 12;
    const totalPages = Math.ceil(pokeList.count / limit);

    useEffect(() => {
        if(!setFooterControls || !setFooterDisplay || !registerHandler) return;
        setFooterControls([ { buttons: ['up', 'down', 'left', 'right'], label: 'navigate' }, { buttons: ['a'], label: 'details' } ]);
        setFooterDisplay('controls');
    }, [ setFooterControls, setFooterDisplay ]);
    
    useEffect(() => {
        if(!registerHandler) return;
        registerHandler(button => {
            switch(button) {
                case 'a': {}; return;
                case 'b': { navigate('..') }; return;
                
                case 'up': {
                    const prevPkmnIndex = currentPokemon - 1;
                    if(prevPkmnIndex !== -1) {
                        setCurrentPokemon(prevPkmnIndex);
                        console.log(prevPkmnIndex, limit * (page - 1) - 1);
                        if(prevPkmnIndex === limit * (page - 1) - 1) {
                            setPage(page - 1);
                        }
                    } else {
                        setPage(totalPages);
                        setCurrentPokemon(pokeList.results.length - 1)
                    }
                }; return;
    
                case 'down': {
                    const nextPkmnIndex = currentPokemon + 1;
                    if(pokeList.results.at(nextPkmnIndex)) {
                        setCurrentPokemon(nextPkmnIndex);
                        if(nextPkmnIndex >= page * limit) {
                            setPage(page + 1);
                        }
                    } else {
                        setCurrentPokemon(0);
                        setPage(1);
                    }
                }; return;
                
                case 'left': {
                    const prevPage = page - 1;
                    if(prevPage > 0) {
                        setPage(prevPage)
                        setCurrentPokemon(((prevPage) * limit) - 1);
                    } else {
                        setPage(totalPages);
                        setCurrentPokemon(pokeList.results.length - 1);
                    }
                }; return;
                
                case 'right': {
                    const nextPage = page + 1;
                    if(nextPage <= totalPages) {
                        setPage(nextPage);
                        setCurrentPokemon((nextPage - 1) * limit)
                    } else {
                        setPage(1);
                        setCurrentPokemon(0);
                    }
                }; return;
            }
        });
    }, [ registerHandler, currentPokemon, page, pokeList, totalPages, navigate ]);

    return (
        <PokedexPageBase name="list" className="flex items-stretch">
            <PokeList 
                pokeList={pokeList} 
                currentPokemon={currentPokemon}
                page={page}
                limit={limit}
            />
            <PokeListPreview currentPokemon={pokeList.results.at(currentPokemon)?.name} />
        </PokedexPageBase>
    );
}

type Props = ComponentProps<'div'> & {
    pokeList: PokemonListResponse;
    currentPokemon: number;
    page: number;
    limit: number;
};
function PokeList({ pokeList, currentPokemon, page, limit }: Props) {
    const start = (page - 1) * limit;
    const end = limit * page;
    return (
        <div className="border-e-1 grid grid-rows-12 transition-[width]">
        {   pokeList.results.slice(start, end).map(pl => 
                <PokeListItem key={pl.name} pokemon={pl} currentPokemon={pokeList.results.at(currentPokemon)?.name} />
        )}
        </div>
    )
}

type PokeListItemProps = ComponentProps<'div'> & {
    pokemon: NamedAPIResource;
    currentPokemon?: string;
};
function PokeListItem({ pokemon, currentPokemon }: PokeListItemProps) {
    return (
        <Item 
            data-selected={pokemon.name === currentPokemon} 
            className="
                group p-0 px-[1cqw] rounded-none border-x-0
                data-[selected=true]:border-y data-[selected=true]:border-white data-[selected=true]:bg-white data-[selected=true]:text-green-700
                last:data-[selected=true]:border-b-0 first:data-[selected=true]:border-t-0
            "
        >
            <ItemContent className="p-0">
                <PokedexTypography.XS2>
                    <PokemonNameFormatted>{ pokemon.name }</PokemonNameFormatted>
                </PokedexTypography.XS2>
            </ItemContent>
        </Item>
    );
}

type PokeListPreviewProps = ComponentProps<'div'> & {
    currentPokemon?: string;
};
function PokeListPreview({ currentPokemon }: PokeListPreviewProps) {
    const { data: pokemon, loading, error } = usePokemon(currentPokemon);
    return (
        <div data-loading={loading} className="flex flex-1 items-center justify-center bg-white/40 relative data-[loading=false]:items-end @container">
            { loading && <PKDXUI.Loading className="size-[10cqw] duration-1000! animate-spin"/> }
            { !loading && !error && pokemon &&
                <>
                    <PokeImage sprites={pokemon?.sprites} variant="official-artwork" className="size-full object-contain" />
                    <span className="absolute -translate-y-[2.5cqh] text-center">
                        <PokemonNameFormatted>{ pokemon.name }</PokemonNameFormatted>
                    </span>
                    <span className="absolute top-[0cqw] right-[0cqw] p-[1cqw] border-b-1 border-l-1 border-white">
                        <PokedexTypography.XS>
                            <PokemonId>
                                { pokemon.id }
                            </PokemonId>
                        </PokedexTypography.XS>
                    </span>
                </>
            }
        </div>
    );
}