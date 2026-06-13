// import React from 'react'

const Navbar = () => {
  return (

      <nav className='bg-slate-800  text-white'>
        <div className="mycontainer flex items-center justify-between px-4 py-5 h-14">
          
        <div className="logo font-bold text-2xl">
           <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        </div>
    
      <button className=' text-white  rounded-full flex gap-1 px-1 py-1 items-center ring-slate-600 ring-1 '>
      <img className='invert w-9 ' src="icons/github.png" alt="" />
     <span className='font-bold'>GitHub</span>
      </button>
    
        



        </div>
      </nav>
 
  )
}

export default Navbar
