import React from 'react'
import   {BrowserRouter,Routes,Route} from "react-router-dom"

import Dashboard from './components/pages/Dashboard'
import { Taskpage } from './components/pages/Taskpage'



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/my-task' element={<Taskpage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
