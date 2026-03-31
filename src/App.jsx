import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import RootLayout from './Componets/Layout/RootLayout'
import Home from './Componets/Page/Home'
import Shop from './Componets/Page/Shop'
import About from './Componets/Page/About'
import Contact from './Componets/Page/Contact'
import Error from './Componets/Page/Error'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop/>} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact/>} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  )
}

export default App


