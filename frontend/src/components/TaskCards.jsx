import React from 'react'
import {FaClipboardList,FaCheck,FaClock,FaCalendarAlt} from "react-icons/fa"

export const TaskCards = () => {
  return (
    <div className="min-h-screen  bg(--background-color) flex flex-col m-5 ">
      <div className="flex flex-col">
        <div className="  bg-(--primary-color) flex h-40 w-270 ml-30 justify-around items-center rounded-md shadow-md">
          <div className="bg-blue-200 ml-5 w-70 h-25 rounded flex">
            <FaClipboardList className="text-6xl mt-4 ml-2 text-blue-600" />
            <div className="mt-4 ml-7">
              <p className="text-2xl font-semibold">Total tasks </p>
              <h4 className="text-2xl font-bold">1 </h4>
            </div>
          </div>
          <div className="bg-yellow-100 ml-5 w-70 h-25 rounded-xl flex">
            <FaClock className="text-6xl mt-4 ml-2 text-yellow-400" />
            <div className="mt-4 ml-7">
              <p className="text-2xl font-semibold">Total tasks </p>
              <h4 className="text-2xl font-bold">1 </h4>
            </div>
          </div>{" "}
          <div className="bg-green-200 ml-5 w-70 h-25 rounded flex">
            <FaCheck className="text-6xl mt-4 ml-2 text-green-500" />
            <div className="mt-4 ml-7">
              <p className="text-2xl font-semibold">Total tasks </p>
              <h4 className="text-2xl font-bold">1 </h4>
            </div>
          </div>
        </div>
        <div className=" grid grid-cols-3 gap-5 mt-6">
          <div className="border-5 border-x-(--primary-color) border-y-0 w-100 rounded-lg ml-5 shadow-2xl">
            <div className="flex justify-between ">
              <h1 className="text-2xl font-semibold ml-5">taskTitle</h1>
              <p className="mr-5">Pririty</p>
            </div>
            <p className="ml-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure,
              delectus!
            </p>
            <div className="flex justify-between mt-5">
              <h4 className="ml-5">High priprity</h4>
              <p className="flex mr-5">
                {" "}
                <FaCalendarAlt className="mr-2 mt-1" /> Due:Dec:08,2018
              </p>
            </div>

            <div className="flex justify-end mt-5 mr-5 gap-5 ">
              <button className="bg-blue-400 text-blue-700 py-2 px-6 rounded-md duration-150 hover:bg-blue-700 hover:text-white">
                Edit{" "}
              </button>
              <button className="py-2 px-6 bg-red-500 text-red-800 rounded-md hover:bg-red-800  hover:text-white">
                Delete{" "}
              </button>
            </div>
          </div>
          <div className="border-5 border-x-(--primary-color) border-y-0 w-100 rounded-lg ml-5 shadow-2xl">
            <div className="flex justify-between ">
              <h1 className="text-2xl font-semibold ml-5">taskTitle</h1>
              <p className="mr-5">Pririty</p>
            </div>
            <p className="ml-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure,
              delectus!
            </p>
            <div className="flex justify-between mt-5">
              <h4 className="ml-5">High priprity</h4>
              <p className="flex mr-5">
                {" "}
                <FaCalendarAlt className="mr-2 mt-1" /> Due:Dec:08,2018
              </p>
            </div>

            <div className="flex justify-end mt-5 mr-5 gap-5 ">
              <button className="bg-blue-400 text-blue-700 py-2 px-6 rounded-md duration-150 hover:bg-blue-700 hover:text-white">
                Edit{" "}
              </button>
              <button className="py-2 px-6 bg-red-500 text-red-800 rounded-md hover:bg-red-800  hover:text-white">
                Delete{" "}
              </button>
            </div>
          </div>
          <div className="border-5 border-x-(--primary-color) border-y-0 w-100 rounded-lg ml-5 shadow-2xl">
            <div className="flex justify-between ">
              <h1 className="text-2xl font-semibold ml-5">taskTitle</h1>
              <p className="mr-5">Pririty</p>
            </div>
            <p className="ml-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure,
              delectus!
            </p>
            <div className="flex justify-between mt-5">
              <h4 className="ml-5">High priprity</h4>
              <p className="flex mr-5">
                {" "}
                <FaCalendarAlt className="mr-2 mt-1" /> Due:Dec:08,2018
              </p>
            </div>

            <div className="flex justify-end mt-5 mr-5 gap-5 ">
              <button className="bg-blue-400 text-blue-700 py-2 px-6 rounded-md duration-150 hover:bg-blue-700 hover:text-white">
                Edit{" "}
              </button>
              <button className="py-2 px-6 bg-red-500 text-red-800 rounded-md hover:bg-red-800  hover:text-white">
                Delete{" "}
              </button>
            </div>
          </div>
          <div className="border-5 border-x-(--primary-color) border-y-0 w-100 rounded-lg ml-5 shadow-2xl">
            <div className="flex justify-between ">
              <h1 className="text-2xl font-semibold ml-5">taskTitle</h1>
              <p className="mr-5">Pririty</p>
            </div>
            <p className="ml-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure,
              delectus!
            </p>
            <div className="flex justify-between mt-5">
              <h4 className="ml-5">High priprity</h4>
              <p className="flex mr-5">
                {" "}
                <FaCalendarAlt className="mr-2 mt-1" /> Due:Dec:08,2018
              </p>
            </div>

            <div className="flex justify-end mt-5 mr-5 gap-5 ">
              <button className="bg-blue-400 text-blue-700 py-2 px-6 rounded-md duration-150 hover:bg-blue-700 hover:text-white">
                Edit{" "}
              </button>
              <button className="py-2 px-6 bg-red-500 text-red-800 rounded-md hover:bg-red-800  hover:text-white">
                Delete{" "}
              </button>
            </div>
          </div>
          <div className="border-5 border-x-(--primary-color) border-y-0 w-100 rounded-lg ml-5 shadow-2xl">
            <div className="flex justify-between ">
              <h1 className="text-2xl font-semibold ml-5">taskTitle</h1>
              <p className="mr-5">Pririty</p>
            </div>
            <p className="ml-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure,
              delectus!
            </p>
            <div className="flex justify-between mt-5">
              <h4 className="ml-5">High priprity</h4>
              <p className="flex mr-5">
                {" "}
                <FaCalendarAlt className="mr-2 mt-1" /> Due:Dec:08,2018
              </p>
            </div>

            <div className="flex justify-end mt-5 mr-5 gap-5 ">
              <button className="bg-blue-400 text-blue-700 py-2 px-6 rounded-md duration-150 hover:bg-blue-700 hover:text-white">
                Edit{" "}
              </button>
              <button className="py-2 px-6 bg-red-500 text-red-800 rounded-md hover:bg-red-800  hover:text-white">
                Delete{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

