import laptop from '../assets/laptop_kodigo.jpg';

export const Analytics = () => {
  return (
    <div className="w-full bg-white py-16 px-4">
        <div className="max-w-[1240px] mx-auto grid md:grid-cols-2">
            <img src={laptop} alt="/" />
            <div>
                <p className="text-[#FF6A00] font-bold">ANALYTICS</p>
                <h1 className="md:text-4xl sm:text-3xl text-2xl font-bold py-2">Controla tus datos</h1>
                <p>Domina el análisis de datos en nuestro bootcamp
Aprende a transformar datos en información valiosa con nuestras herramientas de análisis avanzadas. En Kodigo, te enseñamos a crear reportes, gráficos y dashboards para tomar decisiones inteligentes y potenciar tus proyectos tecnológicos.</p>
                <button className="bg-[#000300] text-[#FF6A00] w-[200px] rounded-md font-medium my-6 mx-auto py-3 block">Comienza hoy </button>
            </div>

        </div>

    </div>
  )
}
export default Analytics