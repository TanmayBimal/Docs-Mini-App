import React from 'react'
import Background from './components/Background'
import Foreground from './components/Foreground'

const App = () => {   //tracking tighter reduce letter spacing 
  // leading none line height manage karti hai
  return (
    <div className='relative w-full h-screen bg-zinc-800'>
      <Background/>
      <Foreground/>
    </div>
  )
}

export default App
