import React from 'react'
import   {BrowserRouter,Routes,Route} from "react-router-dom"

import Dashboard from './components/pages/Dashboard'


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
