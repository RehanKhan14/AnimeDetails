import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import AnimePage from './Pages/AnimePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Anime/:id' element={<AnimePage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
