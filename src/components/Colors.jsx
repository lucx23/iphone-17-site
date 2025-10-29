import React, { useState } from 'react'

const Colors = () => {
    const colors = [
        {id:'blue', name: 'Titânio Azul', image: '../../public/img/iphone-blue.jpg', colorClass: 'bg-blue-600'},
        {id:'silver', name: 'Titânio Natural', image: '../../public/img/iphone-silver.jpg', colorClass: 'bg-gray-300'},
        {id:'orange', name: 'Titânio Laranja', image: '../../public/img/iphone-orange.jpg', colorClass: 'bg-orange-500'},
    ];

    const models = [
        {name: 'Pro Max', screen: '6.9 Polegadas', storage: '256GB, 512GB ou 1TB', battery: '33h de vídeo', weight: '221g'},
        {name: 'Pro', screen: '6.3 Polegadas', storage: '128GB, 256GB ou 512GB', battery: '29h de vídeo', weight: '199g'},
    ];

    const [selectedColor, setSelectedColor] = useState('blue');

    return (
        <section id='colors' className='py-20 px-8'>
            <div className='max-w-7xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-5xl md:text-6xl font-bold mb-4'>Escolha sua cor</h2>
                    <p className='text-xl text-gray-400'>Acabamentos em titânio lindos</p>
                </div>

                <div className='mb-12'>
                    <div className='relative w-full max-w-3xl mx-auto'>
                        <div className='relative flex items-center justify-center min-h-[500px]'>
                            <img src={colors.find(color => color.id === selectedColor).image} alt="Iphone 17" className='max-w-full max-h-[600px] mx-auto' />
                        </div>

                        <div className='absolute bottom-8 left-0 right-0 text-center'>
                            <div className='backdrop-blur-md bg-black/40 inline-block px-8 py-4 rounded-full'>
                                <h3 className='font-semibold text-1xl'>{colors.find(color => color.id === selectedColor).name}</h3>
                            </div>
                        </div>
                    </div>

                    <div className='flex items-center justify-center'>
                        {colors.map(color => (
                            <button className={`relative transition-all duration-300 `} key={color.id} onClick={() =>setSelectedColor(color.id)}>
                                <div className={`${color.colorClass} border-3 transition-all w-12 h-12 opacity-65 rounded-full mx-4 cursor-pointer ${selectedColor === color.id ? 'opacity-100 scale-115 border-white' : 'border-gray-600'}`}></div>
                            </button>
                        ))}
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 mx-auto gap-16 mt-20'>
                        {models.map((model, index) => (
                            <div key={index} className='bg-linear-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-gray-800'>
                                <div className='text-4xl mb-4'>📱</div>
                                <h3 className='text-2xl font-bold mb-4'>{model.name}</h3>
                                <p className='text-gray-400 mb-4'>{model.screen}</p>
                                <ul className='space-y-2 text-gray-300'>
                                    <li>{model.storage}</li>
                                    <li>{model.battery}</li>
                                    <li>{model.weight}</li>
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className='text-center mb-16'>
                        <button className='bg-blue-700 hover:bg-blue-800 text-white px-12 py-4 rounded-full text-lg transition-all duration-300 cursor-pointer mt-10 mb-2 hover:scale-105 shadow-md shadow-blue-500/50'>Compre agora a partir de R$9.950,00</button>
                        <p>Ou em até 12x de R$774,92 sem juros</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Colors
