import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import Hero from './components/Hero';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
    </>
  )
}

export default App
