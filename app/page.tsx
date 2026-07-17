
import React from 'react';
import Countdown from './Countdown';

const PaginaCasamiento = () => {
  return (
    <main className="min-h-screen bg-[#F4F1EA] p-6 md:p-12 text-[#2D2D2D] font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <header className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif text-[#1A1A1A]">
            Nos vamos a casar
          </h1>
          <p className="text-[#C5B358] uppercase tracking-[0.3em] text-sm mt-4 font-bold">
            06.03.2027
          </p>
        </header>

        {/* Tarjeta 1: Introducción */}
        <section className="bg-white min-h-3.5 p-10  md:p-16 rounded-[2rem] shadow-sm border border-[#E8E4D9] text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-[#1A1A1A] mb-6">Pedro & Nil</h1>
          <div className="w-16 h-[1px] bg-[#C5B358] mx-auto mb-8"></div>
          <p className="text-xl md:text-xl text-[#5C5C5C] leading-relaxed max-w-md mx-auto italic">
            Queremos celebrar nuestra historia junto a las personas que más queremos.
          </p>
          <div className= "pt-10">
            <Countdown />
          </div>
        </section>

        {/* Tarjeta 2: Donde y Cuando */}
        <section className="bg-white p-10 md:p-16 rounded-[2rem] shadow-sm border border-[#E8E4D9]">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[#C5B358] mb-12 text-center font-bold">Detalles del día</h2>
          
          <div className="mt-12 text-center p-8 border-t border-[#F4F1EA]">
            <p className="text-2xl font-bold text-[#1A1A1A]">06 / 03 / 2027</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Columna Iglesia */}
            <div className="text-center flex flex-col items-center">
              <h3 className="text-lg font-bold mb-2">Iglesia</h3>
              <p className="text-[#7A7A7A] text-sm leading-relaxed mb-4">Capilla Santa Cecilia<br />Córdoba</p>
              
              <div className="w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-[#E8E4D9] mb-4">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4099.301433905891!2d-64.17066655!3d-31.454655699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a321d2ebe793%3A0x5f2ad03aaf2d9852!2sCapilla%20Santa%20Cecilia%2C%20X5014ESD%20C%C3%B3rdoba!5e0!3m2!1ses-419!2sar!4v1783800558308!5m2!1ses-419!2sar" 
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy" 
                />
              </div>
              <p className="text-[#1A1A1A] font-semibold">18:30 hs</p>
            </div>

            <div className="md:hidden w-full h-px bg-gradient-to-r from-transparent via-[#E8E4D9] to-transparent my-4"></div>

            {/* Columna Salón */}
            <div className="text-center flex flex-col items-center">
              <h3 className="text-lg font-bold mb-2">Salón</h3>
              <p className="text-[#7A7A7A] text-sm leading-relaxed mb-4">Dirección del Salón<br />Córdoba</p>
              
              <div className="w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-[#E8E4D9] mb-4">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4098.350997582295!2d-64.147443!3d-31.476365400000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432bcb2d5347b23%3A0xf4d6885d2590649e!2sAgrupacion%20Gaucha%2020%20De%20Junio!5e0!3m2!1ses-419!2sar!4v1783801325281!5m2!1ses-419!2sar" 
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy" 
                />
              </div>
              <p className="text-[#1A1A1A] font-semibold">19:30 hs</p>
            </div>

          </div>


        </section>

        {/* Tarjeta 3: Confirmación */}
        <section className="bg-white p-10 md:p-16 rounded-[2rem] shadow-sm border border-[#E8E4D9] text-center text-white">
          <h2 className="text-3xl font-serif mb-6 text-[#585858]">Confirmar Asistencia</h2>
          
          <div className=" w-full h-px bg-gradient-to-r from-transparent via-[#E8E4D9] to-transparent my-4"></div>
          

          <p className="text-[#a19f9f] mb-8 max-w-sm mx-auto text-xl leading-relaxed">
            Para confirmar, por favor completa el registro en el siguiente formulario, luego te dejamos nuestros datos bancarios para que puedas abonar la tarjeta.
          </p>
          
          <a 
            href="https://forms.gle/ozbZcXXLEm7quoga8" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-[#F4F1EA] border-1 text-[#1A1A1A] px-10 py-4 rounded-full hover:bg-[#E8E4D9] transition-all font-bold tracking-wide text-sm uppercase"
          >
            Confirmar mi lugar
          </a>
        </section>

        <section className="bg-white p-10 md:p-12 rounded-[2rem] border border-[#E8E4D9] shadow-sm mt-8">
            <h3 className="text-sm tracking-[0.2em] uppercase text-[#C5B358] mb-8 text-center font-bold">
              Datos para la transferencia
            </h3>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
              {/* Caja de Información */}
              <div className="space-y-4 text-center">
                <div>
                  <p className="text-[#7A7A7A] text-xs uppercase tracking-widest mb-1">Alias</p>
                  <p className="text-xl font-bold text-[#1A1A1A]">PEDRO.NIL.CASAMIENTO</p>
                </div>
                <div>
                  <p className="text-[#7A7A7A] text-xs uppercase tracking-widest mb-1">Titular</p>
                  <p className="text-md text-[#2D2D2D]">Pedro Joaquin Herrera</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-16 bg-[#E8E4D9]"></div>

              <div className="text-center">
                <p className="text-[#7A7A7A] text-xs uppercase tracking-widest mb-1">Monto a transferir</p>
                <p className="text-3xl font-serif text-[#C5B358]">$70.000</p>
              </div>
            </div>
  
          <p className="text-center text-[#7A7A7A] text-xs mt-8 italic">
            * Por favor, hacernos llegar el comprobante de transferencia.
          </p>
        </section>

        <section className="bg-white p-10 md:p-10 rounded-[2rem] shadow-sm border border-[#E8E4D9] text-center">
          <p className="text-[#a19f9f] mb-8 max-w-150 mx-auto text-2xl leading-relaxed italic">
            El mejor regalo que podemos recibir es que nos acompañes con tu presencia.
          </p>
          
          <div className="mt-6">
            <p className="text-[#1A1A1A] font-serif text-2xl">Con amor,</p>
            <p className="text-[#a19f9f] font-serif text-3xl mt-2 italic">Nil & Pedro</p>
            <p className="text-[#C5B358] font-serif text-4xl mt-5 ">♡</p>

          </div>
        </section>

      </div>
    </main>
  );
};

export default PaginaCasamiento;