import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import GameLayout from './layouts/GameLayout.js';
import HomePage from './pages/home/Home.js';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={ <GameLayout /> }>
          <Route index element={ <HomePage /> }></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
