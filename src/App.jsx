import './App.css'
import { Route, Routes, NavLink } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Company from './pages/Company'
import AboutDetail from './pages/AboutDetail'
import Board from './pages/Board'
import BoardDetail from './pages/BoardDetail'
import Header from './components/Header'
import Footer from './components/Footer'
import Todo from './pages/Todo'


function App() {

  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/about/:id' element={<AboutDetail/>}/>
        <Route path='/company' element={<Company/>}/>
        <Route path='/todo' element={<Todo />} />
        <Route path='*' element={<NotFound/>}/>
        <Route path='/board' element={<Board/>}/>
        <Route path='/board/:id' element={<BoardDetail/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
