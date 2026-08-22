import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between  px-5 py-4'>
        <h1 className='rounded-full bg-black text-white px-2 py-1 uppercase text-xs tracking-wider'>Target Audience</h1>
        <button className='rounded-full bg-gray-300 px-2 py-1 uppercase text-xs tracking-wider'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
