import React from 'react'
import { TaskCards } from '../TaskCards'
import Sidebar from '../Sidebar'
import Navbar from '../Navbar'

export const Taskpage = () => {
  return (
    <div className='flex'>
        <Sidebar/>
        <div>
<Navbar/>
 <TaskCards/>
        </div>
       
    </div>
  )
}
