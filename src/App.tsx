import { BrowserRouter, Route, Routes } from 'react-router'
import GameLayout from './layouts/GameLayout.js';
import HomePage from './pages/home/Home.js';
import usePokeList from './hooks/PokeList.js';
import PalettePage from './pages/palette/Palette.js';
import HoverPalette from './pages/hover-palette/HoverPalette.js';
import PokedexPage from './pages/pokedex/Pokedex.js';
import PokemonSelectorLayout from './layouts/PokemonSelectorLayout.js';
import PokedexLayout from './layouts/pokedex-layout.js';

function App() {

  const { data: pokeList } = usePokeList();

  return ( pokeList &&
    <main className='h-screen bg-neutral-600 relative overflow-hidden'>
      {/* Pokeball background pattern - rotated -45deg */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(/background/pokeball.png)',
          backgroundSize: '150px 150px',
          backgroundRepeat: 'repeat',
          transform: 'rotate(-45deg)',
          transformOrigin: 'center',
          width: '200%',
          height: '200%',
          top: '-50%',
          left: '-50%'
        }}
      />
      <div className="relative z-10 h-full">
        <BrowserRouter>
          <Routes>
            <Route element={ <GameLayout /> }>
              <Route index element={ <HomePage pokeList={pokeList} /> } />
            </Route>
            <Route element={ <PokemonSelectorLayout pokeList={pokeList} /> }>
              <Route path="palette/:pokemonID" element={ <PalettePage /> } />
              <Route path="hover-palette/:pokemonID" element={ <HoverPalette /> } />
            </Route>
            <Route element={<PokedexLayout />} >
              <Route path="pokedex/:pokemonID" element={ <PokedexPage pokeList={pokeList} /> } />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </main>
  )
}

export default App
