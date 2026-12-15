import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Fuente limpia y legible ideal para blogs
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Descubre Pachuca | Eventos, Gastronomía y Cultura",
  description:
    "Tu guía automatizada sobre lo mejor de Pachuca, Hidalgo. Presentada por Hotel La Joya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-[#FCFCFC] text-gray-900 antialiased selection:bg-[#E9A800]/30 selection:text-gray-900`}
      >
        {/* Contenido Dinámico (Sin barra de navegación) */}
        <main className="flex-grow w-full">{children}</main>

        {/* Pie de Página Premium (Oscuro con acentos dorados) */}
        <footer className="bg-gray-900 py-12 mt-auto">
          <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-300 font-light">
            <p>
              © {new Date().getFullYear()} Descubre Pachuca por{" "}
              <strong className="text-[#E9A800] font-semibold tracking-wide">
                Hotel La Joya
              </strong>
              . Todos los derechos reservados.
            </p>
            <p className="mt-3 text-xs text-gray-500 tracking-wide">
              Aviso de Privacidad | Las fuentes de datos provienen de
              directorios públicos y oficiales.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
