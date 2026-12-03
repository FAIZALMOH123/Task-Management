import React from 'react'
import Sidebar from '../Sidebar'
import Navbar from '../Navbar'

const Dashboard = () => {
  return (
    <div className="flex bg-[#F7F7FC]">
      <Sidebar />
      <Navbar />
    </div>
  );
}

export default Dashboard
