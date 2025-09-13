

export const Newsletter = () => {
  return (
    <div className="w-full py-16 text-white px-4">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-3">
            <div className="lg:col-span-2 my-4">
                <h1 className="md:text-4xl sm:text-3xl text-2xl font-bold py-2">Suscríbete a nuestro boletín</h1>
                <p>Recibe las últimas noticias y actualizaciones de Kodigo</p>
            </div>
            <div className="my-4">
                <div children="flex flex-col sm:flex-row items-center justify-between w-full">
                    <input className="p-3 flex w-full rounded-md text-black" type="email" placeholder="Ingresa tu email"/>
                    <button className="bg-[#000300] text-[#FF6A00] w-[200px] rounded-md font-medium my-6 mx-auto py-3 sm:ml-4">Suscribirse</button>
                </div>
                <p>
                    No compartiremos tu correo electrónico con nadie más. <span className="text-black" >política de privacidad </span>.
                </p>

            </div>
            

        </div>

    </div>
  )
}
export default Newsletter 