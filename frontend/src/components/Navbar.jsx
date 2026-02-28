import React from 'react'

const Navbar = () => {

  return (
    <>
      <nav className='bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg sticky top-0 z-50'>
        <div className='max-w-6xl mx-auto flex justify-between items-center px-6 py-4'>
          
          {/* Logo */}
          <h1 className='text-white text-2xl font-extrabold tracking-wide cursor-pointer hover:scale-105 transition-transform duration-300'>
            Job Portal
          </h1>

          {/* Menu */}
          <ul className='flex gap-8 text-white font-medium'>
            <li className='hover:text-yellow-300 hover:scale-110 transition-all duration-300 cursor-pointer'>
              Home
            </li>
            <li className='hover:text-yellow-300 hover:scale-110 transition-all duration-300 cursor-pointer'>
              About
            </li>
            <li className='hover:text-yellow-300 hover:scale-110 transition-all duration-300 cursor-pointer'>
              Contact
            </li>
          </ul>

        </div>
      </nav>
    </>
  )
}

export default Navbar