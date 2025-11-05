import React from 'react'
import'./App.css'
import { Route,Routes } from 'react-router-dom' 
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skill'
import Contact from './components/Contact'







const App = () => {
  return (
    <div>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='/skill' element={<Skills/>}/>
  <Route path='/Contact' element={<Contact/>}/>


</Routes>

      
      

    </div>
  )
}

export default App