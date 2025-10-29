import React from 'react'

const Intro = () => {
    const specs = [
        {value: '6.3"', label: 'Display Super Retina XDR', color: 'text-blue-600'},
        {value: 'A18 Pro', label: 'Chip mais rápido', color: 'text-orange-500'},
        {value: '48MP', label: 'Sistema de Câmera', color: 'text-blue-600'},
        {value: '29h', label: 'Bateria', color: 'text-orange-500'},
    ];

    return (
        <section className='bg-black py-20 px-6'>
            <div className='max-w-5xl m-auto text-center'>
                <h1 className='text-6xl md:text-8xl font-bold mb-6 '>Iphone 17 Pro</h1>
                <p className='text-2xl md:text-4xl mb-4 text-gradient font-semibold'>Titânio. Tão forte. Tão Leve. Tão Pro</p>
                <p className='text-lg md:text-xl text-gray-300 mb-6 max-w-3xl mx-auto'>Design mais refinado que já criamos</p>
            </div>

            <div className='flex gap-5 flex-col md:flex-row justify-center items-center mb-16'>
                <button className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 cursor-pointer hover:scale-105 shadow-lg shadow-blue-500/50'>Comprar Agora</button>
                <button className='cursor-pointer border-2 border-white rounded-full hover:bg-white hover:text-black px-8 py-4 transition-all duration-300'>Saiba Mais</button>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mx-auto max-w-5xl'>
                {specs.map((spec, index) => (
                    <div key={index} className='cursor-pointer flex flex-col bg-gray-900 hover:bg-gray-800 hover:scale-105 p-4 rounded-2xl items-center text-center mb-8 transition-all duration-300'>
                        <p className={`block text-4xl md:text-5xl font-bold mb-2 ${spec.color}`}>{spec.value}</p>
                        <p className='block text-lg md:text-xl text-gray-300'>{spec.label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Intro
