import { useState, useEffect } from 'react'
import SongGame from './components/SongGame'
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>🎵 Song Guessing Game 🎵</h1>
      <SongGame />
    </div>
  )
}

export default App

