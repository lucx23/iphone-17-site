import React from 'react'

const Footer = () => {

    const sections = [
        { title: 'Comprar e saber mais', links: ['Iphone 17 Pro', 'Iphone 17 Pro Max', 'Comparar Modelos', 'Acessórios'] },
        { title: 'Especificações', links: ['Características Técnicas', 'Cãmera', 'Bateria', 'Display'] },
        { title: 'Suporte', links: ['Suporte ao Iphone', 'AppleCare+', 'iOS 19', 'Contato'] },
        { title: 'Apple', links: ['Sobre a Apple', 'Newsroom', 'Privacidade', 'Carreiras'] }
    ]

    const buttonLinks = ['Política de Privacidade', 'Termos de Uso', 'Vendas']
    return (
        <footer className='bg-linear-to-br from-gray-900 to-transparent border-t border-gray-800'>
            <div className='max-w-7xl mx-auto px-6 py-12'>
                <div className='grid text-center md:grid-cols-4 gap-8 mb-8'>
                    {sections.map((section, index) => (
                        <div key={index}>
                            <h4 className='font-semibold mb-4'>{section.title}</h4>
                            <ul className='space-y-2 text-sm text-gray-400'>
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}><a className='transition-all duration-300 hover:text-white cursor-pointer'>{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className='border-t border-gray-800 py-6'>
                    <div className='flex flex-col md:flex-row justify-between items-center gap-5'>
                        <p className='text-sm text-gray-500'>Copyright © 2025 Apple Inc. Todos os direitos reservados.</p>
                        <div className='flex flex-col md:flex-row items-center gap-6 text-sm'>
                            {buttonLinks.map((buttonLink, index) => (
                                <a key={index} className='text-sm text-gray-400 mx-2 hover:text-white transition-all duration-300 cursor-pointer'>{buttonLink}</a>
                            ))}
                        </div>
                    </div>
                    <p className='text-xs text-gray-500 mt-3'>Site criado para fins educacionais.</p>
                </div>
            </div>


        </footer>
    )
}

export default Footer
