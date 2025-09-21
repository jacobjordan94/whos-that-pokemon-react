import { BrowserRouter, Route, Routes } from 'react-router'
import GameLayout from './layouts/GameLayout.js';
import HomePage from './pages/home/Home.js';
import usePokeList from './hooks/PokeList.js';
import PalettePage from './pages/palette/Palette.js';
import HoverPalette from './pages/hover-palette/HoverPalette.js';
import PokedexPage from './pages/pokedex/Pokedex.js';
import PokemonSelectorLayout from './layouts/PokemonSelectorLayout.js';

function App() {

  const [ pokeList ] = usePokeList();

  return ( pokeList &&
    <BrowserRouter>
      <Routes>
        <Route element={ <GameLayout /> }>
          <Route index element={ <HomePage pokeList={pokeList} /> } />
        </Route>
        <Route element={ <PokemonSelectorLayout pokeList={pokeList} /> }>
          <Route path="palette/:pokemonID" element={ <PalettePage pokeList={ pokeList } /> } />
          <Route path="pokedex/:pokemonID" element={ <PokedexPage pokeList={ pokeList } /> } />
          <Route path="hover-palette/:pokemonID" element={ <HoverPalette /> } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
