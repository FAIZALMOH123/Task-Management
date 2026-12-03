import React from 'react'
import { FaBell, FaSearch } from 'react-icons/fa';

const Navbar = () => {
  return (
    <div className="bg-white mt-3 flex justify-between items-center w-full h-20 shadow-2xl">
      <div className="ml-5 ">
        <h1 className="text-2xl font-semibold">Good Morning, Faizal</h1>
        <p className="ml-2">Here's your Productivity Overviwew</p>
      </div>
      <div className="flex gap-10 mb-1">
        <FaSearch className="absolute  left-280 top-10 text-2xl text-gray-500 " />
        <input
          type="text"
          placeholder="Search tasks.."
          className=" bg-white w-100 rounded-2xl py-3 in-focus-within:border-0 placeholder:text-center border-2 border-gray-500"
        />
        <button className="text-4xl">
          <FaBell className="duration-100 hover:text-[#6938E8]" />
        </button>
        <button className="bg-[#6938E8] py-2 px-8 rounded-xl text-white font-semibold text-xl mr-4 duration-150 hover:bg-[#2e0d82] ">
          + Add Task
        </button>
      </div>
    </div>
  );
}

export default Navbar
