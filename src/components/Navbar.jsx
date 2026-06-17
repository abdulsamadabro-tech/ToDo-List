import React from 'react'

const Navbar = () => {
  return (

      <nav className='bg-[#6a7e3f] flex justify-between text-white py-2 '> 
        <div className='logo'>
            <span className='text-xl mx-8 font-bold'>SamaDo</span>
        </div>
        
        <ul className='flex gap-8 mx-9'> 
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
        </ul>
      </nav>
    
  )
}

export default Navbar
