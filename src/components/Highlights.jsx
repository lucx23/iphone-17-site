import React from 'react'

const Highlights = () => {
    const sistem = [
        {value: '48MP', label: 'Principal', description: 'Sensor quad-pixel com foco automático', color: 'text-blue-500'},
        {value: '12MP', label: 'Ultra Wide', description: 'Campo de visão de 120° com modo noturno', color: 'text-orange-600'},
        {value: '12MP', label: 'Telefoto 5x', description: 'Zoom óptico de 5x com estabilização', color: 'text-blue-500'}
    ]
    return (
        <section id='design'>
            <div className='flex flex-col justify-center'>
                <div className='flex flex-col justify-center gap-3 items-center text-center'>
                    <h2 className='text-3xl md:text-5xl font-bold'>Design Revolucionário</h2>
                    <p>Cada detalhe foi pensado para criar a melhor experiência</p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-6'>
                    <div className='bg-gray-900 p-8 rounded-3xl'>
                        <img src="../../public/img/titanium-design.jpg" className='rounded-3xl' alt="Imagem de design" />
                        <h3 className='text-3xl my-3 font-bold'>Titânio Premium</h3>
                        <p className='text-sm text-gray-300'>Estrutura em titânio de grau aeroespacial. O smartphone mais leve e resistente.</p>
                    </div>

                    <div className='bg-gray-900 p-8 rounded-3xl'>
                        <img src="../../public/img/ios-features.jpg" className='rounded-3xl' alt="Imagem de design" />
                        <h3 className='text-3xl my-3 font-bold'>IOS 26</h3>
                        <p className='text-sm text-gray-300'>O sistema operacional mais avançado do mundo, com IA integrado.</p>
                    </div>
                </div>

                <div id='performance' className='bg-gray-900 rounded-3xl p-12 mb-16 mt-10 max-w-5xl mx-auto'>
                    <h3 className='text-gradient text-4xl font-bold mb-6'>A18 Pro</h3>
                    <p className='mb-5 text-gray-300'>O chip mais poderoso em um smartphone.</p>
                    <img className='rounded-3xl w-full mb-4' src="../../public/img/chip-a18-pro.jpg" alt="Chip A18 Pro" />
                    <ul className='space-y-3 text-gray-300'>
                        <li className=''>CPU 20% mais rápida</li>
                        <li>GPU 25% mais rápida</li>
                        <li>Neural Engine com 16 núcleos</li>
                        <li>Ray Tracing acelerado por hardware</li>
                    </ul>
                </div>

                <div className='flex flex-col justify-center items-center max-w-5xl mx-auto'>
                    <h3 className='font-bold text-4xl md:text-4xl'>Sistemas de câmera Pro avançado</h3>

                    <div className={`grid grid-cols-1 md:grid-cols-${sistem.length} gap-6`}>
                        {sistem.map((camera, index) => (
                            <div key={index} className='bg-gray-900 p-6 rounded-3xl my-4 mx-auto hover:bg-gray-700 hover:scale-105 transition-all duration-300 cursor-pointer text-center gap-3 flex flex-col'>
                                <h2 className={`${camera.color} text-4xl font-bold`}>{camera.value}</h2>
                                <h3 className='text-1xl font-bold'>{camera.label}</h3>
                                <p className='text-gray-300 text-sm'>{camera.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Highlights
