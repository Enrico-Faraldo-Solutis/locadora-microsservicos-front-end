import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ShoppingCart from './pages/ShoppingCart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ShoppingCart></ShoppingCart>
    </>
  )
}

export default App
