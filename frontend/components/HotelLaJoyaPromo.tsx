export default function HotelLaJoyaPromo() {
  return (
    <div className="flex flex-col sm:flex-row items-center bg-white border border-gray-200 rounded-xl p-6 shadow-sm gap-6">
      <div className="w-full sm:w-1/3 aspect-video sm:aspect-square bg-slate-100 rounded-lg overflow-hidden relative flex-shrink-0">
        {/* Imagen elegante de habitación de hotel */}
        <img
          src="https://www.lajoyahoteles.com/images/joya/final_Images/gallery/8-Galeria.jpg"
          alt="Habitación Hotel La Joya"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="w-full sm:w-2/3">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Donde empieza cada historia en Pachuca
        </h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          Hay hoteles que son solo una cama, y otros que se convierten en parte
          del viaje. <strong>Hotel La Joya</strong>, pertenece al segundo grupo:
          su ubicación privilegiada te permite despertar cerca de los mercados,
          los murales y las fondas, y volver cada tarde con la sensación de
          haber vivido el día al máximo.
        </p>
        <a
          href="https://hotelpachuca.com/reservacion_bk_test.php"
          className="inline-block bg-[#E9A800] text-white font-semibold px-6 py-2 rounded-lg text-sm hover:bg-[#C79200] transition-colors"
        >
          Reserva tu habitación
        </a>
      </div>
    </div>
  );
}
