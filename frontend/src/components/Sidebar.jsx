import React from 'react'
import {
  FaHome,
  FaTasks,
  FaCalendarAlt,
  FaCog,
  FaListOl,
  FaCheckSquare,
} from "react-icons/fa";


const Sidebar = () => {
  return (
    <div className="bg-[#17152F] w-60 rounded-r  rounded-bl-4xl ml-1 h-190 mt-2 shadow-md">
      <div>
        <a
          href="#"
          className="flex items-center text-white text-xl mb-10 pt-5 font-bold pl-3"
        >
          <FaCheckSquare className="mr-3" />
          TASK MANAGER
        </a>
      </div>

      <ul className=" text-2xl text-white flex flex-col gap-7 ml-4">
        <li className="flex items-center transition-all duration-300 ease-in-out  hover:bg-[#6938E8] py-3  rounded cursor-pointer">
          <FaHome className="mr-2" /> Dashboard
        </li>
        <li className="flex items-center transition-all duration-300 ease-in-out  hover:bg-[#6938E8] py-3 w-full rounded cursor-pointer ">
          <FaTasks className="mr-2" /> My Tasks
        </li>
        <li className="flex items-center transition-all duration-300 ease-in-out  hover:bg-[#6938E8] py-3 w-full rounded cursor-pointer">
          <FaCalendarAlt className="mr-2" /> Calender
        </li>
        <li className="flex items-center transition-all duration-300 ease-in-out  hover:bg-[#6938E8] py-3 w-full rounded cursor-pointer">
          <FaCog className="mr-2" /> Settings
        </li>
      </ul>
    </div>
  );
}
export default Sidebar
