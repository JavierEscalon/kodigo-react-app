import {
    FaFacebook, 
    FaInstagram,
    FaTwitter,
    FaTwitch,
    FaGithub

    } from 'react-icons/fa';

export const Footer = () => {
  return (
    <div className='max-w-[1240px] mx-auto py-16 px-4 grid lg:grid-cols-3 gap-8 text-gray-300 bg-[#5D00FF]'> 
    <div>
        <h1 className='w-full text-3xl font-bold text-[#f8f9f8]'>KODIGO.</h1>
        <p className='py-4'>Nuestra misión es empoderar a los aspirantes a desarrolladores con las habilidades y conocimientos necesarios para prosperar en la industria tecnológica en constante evolución. Nos comprometemos a ofrecer una educación de alta calidad, accesible y práctica que prepare a nuestros estudiantes para enfrentar los desafíos del mundo real y alcanzar sus objetivos profesionales.</p>
        <div className='flex justify-between md:w-[75%] my-6'>
            <FaFacebook size={30} />
            <FaInstagram size={30} />
            <FaTwitter size={30} />
            <FaTwitch size={30} />
            <FaGithub size={30} />

        </div>
    </div>
    <div className='lg:col-span-2 flex justify-between mt-6'>
        <div>
            <h6 className='font-medium text-gray-400'>Compañía</h6>
            <ul>
                <li className='py-2 text-sm'>Acerca de</li>
                <li className='py-2 text-sm'>Blog</li>
                <li className='py-2 text-sm'>Empleos</li>
                <li className='py-2 text-sm'>Prensa</li>
                <li className='py-2 text-sm'>Socios</li>

            </ul>
        </div>
        <div>
            <h6 className='font-medium text-gray-400'>Recursos</h6>
            <ul>
                <li className='py-2 text-sm'>Centro de ayuda</li>
                <li className='py-2 text-sm'>Seguridad</li>
                <li className='py-2 text-sm'>Blog</li>
                <li className='py-2 text-sm'>Tutoriales</li>
                <li className='py-2 text-sm'>Cursos</li>

            </ul>
        </div>
        <div>
            <h6 className='font-medium text-gray-400'>Legal</h6>
            <ul>
                <li className='py-2 text-sm'>Términos</li>
                <li className='py-2 text-sm'>Política de privacidad</li>
                <li className='py-2 text-sm'>Política de cookies</li>
                <li className='py-2 text-sm'>Licencias</li>
                <li className='py-2 text-sm'>Información de seguridad</li>

            </ul>
        </div>
    </div>

    </div>
  )
}
export default Footer
