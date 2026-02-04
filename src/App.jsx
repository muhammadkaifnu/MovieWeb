
import './css/App.css'
import Home from './pages/Home'
import {Routes,Route} from "react-router-dom"
import MovieCard from './components/MovieCard.jsx'
import Favourite from './pages/favourite.jsx'
import NavBarr from './components/navbar.jsx'
function App() {
 

  return (
    <div>
      <NavBarr/>
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/favourites" element={<Favourite/>} />
      </Routes>
    </main>
    </div>
  );
}

export default App
