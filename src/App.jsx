import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Hero />} />
          <Route path='/calculator' element={<Calculator />} />
          <Route path='*' element={<h2>404. Page not found</h2>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
