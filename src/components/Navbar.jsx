import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav className='fixed top-0 w-full bg-black/80 backdrop-blur-md z-50'>
            <div className='max-w-7xl px-6 py-3 flex items-center justify-center gap-8'>
                <a href="#design" className=' hover:text-gray-300 transition-all'>Design</a>
                <a href="#camera" className=' hover:text-gray-300 transition-all'>Câmera</a>
                <a href="#performance" className=' hover:text-gray-300 transition-all'>Performance</a>
                <a href="#cores" className=' hover:text-gray-300 transition-all'>Cores</a>

                <button className='bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full cursor-pointer transition-all'>Comprar</button>
            </div>
        </nav>
    </div>
  )
}

export default Navbar
