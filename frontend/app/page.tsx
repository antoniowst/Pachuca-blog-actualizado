import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
// Importamos nuestro nuevo componente animado (asegúrate de que estén en la misma carpeta)
import AnimatedPost from "./AnimatedPost";

export const revalidate = 3600;

export default async function Home() {
  const postsRef = collection(db, "posts");
  const querySnapshot = await getDocs(postsRef);

  const posts = querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title,
      excerpt: data.excerpt,
      author: data.author,
      date: data.date.toDate().toLocaleDateString("es-MX", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      slug: data.slug,
      category: data.category || "Explora",
      imageUrl:
        data.imageUrl ||
        "https://images.unsplash.com/photo-1582719478250-c89404bb8a0e?q=80&w=800&auto=format&fit=crop",
    };
  });

  return (
    <main className="min-h-screen bg-[#FCFCFC] text-gray-900 font-sans antialiased selection:bg-[#E9A800]/30 selection:text-gray-900 overflow-hidden">
      {/* Cabecera Editorial */}
      <header className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-24 pb-16 border-b border-gray-200/60 text-center md:text-left">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#E9A800] mb-6 leading-none">
          Descubre Pachuca.
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-gray-500 max-w-4xl font-light leading-relaxed mx-auto md:mx-0">
          La guía seleccionada para explorar la gastronomía, cultura y el
          patrimonio de la Bella Airosa, presentada por Hotel La Joya.
        </p>
      </header>

      {/* Listado de Artículos (Renderizado dinámico con animaciones) */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="flex flex-col">
          {posts.map((post, index) => (
            <AnimatedPost key={post.id} post={post} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
