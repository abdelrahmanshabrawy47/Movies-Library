import './App.css'
import { Routes, Route } from 'react-router-dom'


// Layout
import MastLayout from './layouts/MasterLayout'
import SimpleLayout from './layouts/SimpleLayout'

// Pages
import NotFound from './pages/NotFound'
import MoviesPage from './pages/MoviesPage'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import About from './pages/About'
import Login from './pages/Login'
import Users from './pages/Users'
import Product from './pages/Product'
function App() {


  return (
    <>

      <Routes>
        <Route element={<MastLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/movies' element={<MoviesPage />} />
          <Route path='/about' element={<About />} />
          <Route path='/movies/:id' element={<MovieDetails />} />
          <Route path='/users' element={<Users />} />
          <Route path='/products' element={<Product/>} />
        </Route>
        <Route element={<SimpleLayout />}>
          <Route path='/login' element={<Login />}/>
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
