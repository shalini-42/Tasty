import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

import Navbar from './compontent/Navbar/Navbar'
import HomePage from './pages/HomePage/HomePage';
import AboutPage from './pages/AboutPage/AboutPage';
import { Outlet } from 'react-router-dom';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <Navbar />
    </header>
     <main>
      <Outlet/>
     </main>
    </>
  )
}

export default App;
