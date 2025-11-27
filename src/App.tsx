import './css/App.css'
import HomePage from './pages/HomePage'
import Favorites from './pages/Favorites'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className='mainContent'>
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/favorites' element={<Favorites />}/>
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
