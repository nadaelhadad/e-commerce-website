import React from 'react'
import logo from "../../assets/logo.png"
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import DarkMode from './DarkMode';
const Navbar = () => {
    return (
        <div className='shadow-md bg-white
        dark:bg-gray-900 dark:white duration-200
        relative z-40'>
            {/*upper navbar*/}
            <div className='bg-primary'>
                <div className='container bg-primary mx-auto px-[1rem] sm:px-[10rem] py-2 flex justify-between items-center'>
                    <div>
                        <a className="font-bold text-2xl sm:text-3xl flex gap-2 " href='#'>
                            <img className="w-10" src={logo}
                                alt='logo' />
                            shopsy
                        </a>
                    </div>
                    {/* search bar */}
                    <div className='flex justify-between items-center gap-4'>
                        <div className="relative group hidden sm:block">
                            <input
                                type="text"
                                placeholder="search"
                                className="w-[200px] group-hover:w-[300px] transition-all duration-300  border border-gray-300 rounded-full focus:outline-none focus:border-1 focus:border-primary px-2 py-1 bg-white text-xl cursor-pointer"
                            />
                            <IoMdSearch className='text-gray-500 absolute group-hover:text-orange-400 top-1/2 right-2 -translate-y-1/2' />
                        </div>
                        {/* order button */}
                        <button onClick={() => alert("Ordering not available yet")}
                            className='bg-gradient-to-r from-orange-500 to-orange-700 transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group'>
                            <span className='group-hover:block hidden transition-all duration-200'>
                                Order
                            </span>
                            <FaCartShopping className='drop-shadow-sm text-white' />
                        </button>
                        <DarkMode />
                    </div>


                </div>
            </div>
            {/*lower navbar*/}
            <div></div>
        </div>
    )
}

export default Navbar