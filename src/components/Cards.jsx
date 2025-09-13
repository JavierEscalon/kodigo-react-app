import Single from '../assets/single_kodigo.png';
import double from '../assets/double_kodigo.png';
import triple from '../assets/triple_kodigo.png';


export const Cards = () => {
  return (
    <div className="w-full py-[10rem] px-4 bg-white">
        <div className="max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8">
            <div className="w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
                <img className='w-20 mx-auto mt-[-3rem] bg-white' src={Single} alt="/" />
                <h2 className='text-2xl font-bold text-center py-8'>Básico</h2>
                <p className='text-center text-4xl font-bold'>$49</p>
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8'>Acceso a cursos básicos</p>
                    <p className='py-2 border-b mx-8'>Soporte limitado</p>
                    <p className='py-2 border-b mx-8'>Comunidad en línea</p>
                </div>
                <button className='bg-[#000300] text-[#FF6A00] w-[200px] rounded-md font-medium my-6 mx-auto py-3 block'>Comienza hoy </button>
                

            </div>
            <div className="w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
                <img className='w-20 mx-auto mt-[-3rem] bg-white' src={double} alt="/" />
                <h2 className='text-2xl font-bold text-center py-8'>Básico</h2>
                <p className='text-center text-4xl font-bold'>$49</p>
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8'>Acceso a cursos básicos</p>
                    <p className='py-2 border-b mx-8'>Soporte limitado</p>
                    <p className='py-2 border-b mx-8'>Comunidad en línea</p>
                </div>
                <button className='bg-[#000300] text-[#FF6A00] w-[200px] rounded-md font-medium my-6 mx-auto py-3 block'>Comienza hoy </button>
                

            </div>            <div className="w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
                <img className='w-20 mx-auto mt-[-3rem] bg-white' src={triple} alt="/" />
                <h2 className='text-2xl font-bold text-center py-8'>Básico</h2>
                <p className='text-center text-4xl font-bold'>$49</p>
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8'>Acceso a cursos básicos</p>
                    <p className='py-2 border-b mx-8'>Soporte limitado</p>
                    <p className='py-2 border-b mx-8'>Comunidad en línea</p>
                </div>
                <button className='bg-[#000300] text-[#FF6A00] w-[200px] rounded-md font-medium my-6 mx-auto py-3 block'>Comienza hoy </button>
                

            </div>
        </div>

    </div>
  )
}
export default Cards
