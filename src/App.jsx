import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import MainPage from './components/MainPage'

function App() {

  return (
    <>
<Navbar />
<MainPage />
    </>
  )
}

export default App
