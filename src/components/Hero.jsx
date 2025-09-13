import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

export const Hero = () => {
  const typedRef = useRef(null); // referencia al span donde se escribirá el texto

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["BTB", "BTC", "SASS"],
      typeSpeed: 120,
      backSpeed: 140,
      loop: true,
    });

    return () => {
      typed.destroy(); // limpiar instancia al desmontar
    };
  }, []);

  return (
    <div className="text-white">
      <div className="max-w-[800px] mt-[-96px] w-full h-screen mx-auto text-center flex flex-col justify-center">
        <p className="text-[#fafafa] font-bold p-2">
          APRENDIENDO CON KODIGO
        </p>
        <h1 className="md:text-7xl sm:text-6xl text-4xl font-bold md:py-6">
          Crece con datos
        </h1>
        <div className="flex justify-center items-center">
          <p className="md:text-5xl sm:text-4xl text-xl font-bold py-4">
            Educación ágil y flexible para
          </p>
          <span
            ref={typedRef}
            className="md:text-5xl sm:text-4xl text-xl font-bold md:pl-4 pl-2 text-[#000300]"
          ></span>
        </div>
        <p className="md:text-2xl text-xl font-bold text-[#000300]">
          Potencia tu carrera con BTB, BTC y SASS
        </p>
        <button className="bg-gradient-to-r from-[#FF6A00] via-[#FF2D95] to-[#5D00FF] w-[200px] rounded-md font-medium my-6 mx-auto py-3 text-black">
          Inscríbete hoy
        </button>
      </div>
    </div>
  );
};
