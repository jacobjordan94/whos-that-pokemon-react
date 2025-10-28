import { BrowserRouter, Route, Routes } from 'react-router'
import usePokeList from './hooks/PokeList.js';
import PokedexPage from './pages/pokedex/pokemon/Pokedex.js';
import PokedexLayout from './layouts/pokedex-layout.js';
import PokedexIndex from './pages/pokedex/index.js';
import NotFoundPokedexPage from './pages/pokedex/not-found.js';
import PokedexTestPage from './pages/pokedex/test.js';
import PokedexListPage from './pages/pokedex/pokemon/list.js';
import PokemonIndex from './pages/pokedex/pokemon/index.js';
import PokedexGridPage from './pages/pokedex/pokemon/grid.js';
import PokedexFilterPage from './pages/pokedex/pokemon/filter/index.js';
import PokedexFilterColorPage from './pages/pokedex/pokemon/filter/color.js';

function App() {

  const { data: pokeList } = usePokeList();

  return ( pokeList &&
    <main className='h-screen bg-neutral-600 relative overflow-hidden flex flex-col'>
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
      <div className="relative z-10 flex flex-col h-full">
        <BrowserRouter>
          {/* <Header /> */}
          <div className="flex-1 overflow-auto">
            <Routes>
              <Route element={<PokedexLayout pokeList={pokeList} />} >
                <Route index element={<PokedexIndex />} />
                <Route path="pokemon">
                  <Route index element={ <PokemonIndex /> } />
                  <Route path="detail/:pokemonID" element={ <PokedexPage /> } />
                  <Route path="list" element={<PokedexListPage />} />
                  <Route path="grid" element={ <PokedexGridPage /> } />
                  {/* Filter routes */}
                  <Route path="filter">
                    <Route index element={ <PokedexFilterPage /> } />
                    <Route path='color'      element={ <PokedexFilterColorPage /> } />
                    <Route path='advanced'   element={<></>} />
                    <Route path='egg-group'  element={<></>} />
                    <Route path='generation' element={<></>} />
                    <Route path='habitat'    element={<></>} />
                    <Route path='letter'     element={<></>} />
                    <Route path='shape'      element={<></>} />
                  </Route>
                </Route>
                <Route path='test' element={ <PokedexTestPage /> } />
                <Route path="*" element={ <NotFoundPokedexPage /> } />
              </Route>
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </main>
  )
}

export default App
