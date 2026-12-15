/*import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { notFound } from "next/navigation";
import HotelLaJoyaPromo from "@/components/HotelLaJoyaPromo";
import Link from "next/link";

export const revalidate = 3600;

// Actualizamos la firma de la función para indicar que params es una Promesa
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // 1. Desenvolvemos la promesa de params (Requisito de Next.js 15+)
  const { slug } = await params;

  // 2. Buscar el artículo en Firebase usando el slug resuelto
  const postsRef = collection(db, "posts");
  const q = query(postsRef, where("slug", "==", slug));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    notFound();
  }

  const doc = querySnapshot.docs[0];
  const post = doc.data();
  const dateStr = post.date.toDate().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 3. Generar Datos Estructurados (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        articleSection: post.category,
        articleBody: post.excerpt,
        datePublished: post.date.toDate().toISOString(),
        author: {
          "@type": "Organization",
          name: post.author,
        },
      },
      {
        "@type": "LodgingBusiness",
        name: "Hotel La Joya",
        description:
          "El hospedaje ideal en Pachuca para explorar turismo y cultura.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pachuca",
          addressRegion: "Hidalgo",
          addressCountry: "MX",
        },
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto py-10 w-full px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-8">
        <Link
          href="/"
          className="text-sm font-bold text-[#E9A800] uppercase tracking-widest hover:underline"
        >
          ← Volver al inicio
        </Link>
      </div>

      <header className="mb-10 text-center">
        <span className="text-sm font-bold text-yellow-500 uppercase tracking-widest">
          {post.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-black uppercase mt-4 mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="text-sm text-gray-500 uppercase tracking-wider space-x-2">
          <span>Por {post.author}</span>
          <span>•</span>
          <time dateTime={post.date.toDate().toISOString()}>{dateStr}</time>
        </div>
      </header>

      <div className="w-full aspect-video bg-slate-200 rounded-3xl shadow-md mb-12 overflow-hidden relative">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-400">
            Sin imagen disponible
          </div>
        )}
      </div>

      <section
        className="prose prose-lg prose-slate max-w-none text-gray-700 leading-relaxed mb-16"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <footer className="mt-16 border-t border-gray-200 pt-10">
        <HotelLaJoyaPromo />
      </footer>
    </article>
  );
}
*/

import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { notFound } from "next/navigation";
import HotelLaJoyaPromo from "@/components/HotelLaJoyaPromo";
import Link from "next/link";

// 1. AGREGAMOS ESTA FUNCIÓN PARA LA EXPORTACIÓN ESTÁTICA
export async function generateStaticParams() {
  const postsRef = collection(db, "posts");
  const querySnapshot = await getDocs(postsRef);

  return querySnapshot.docs.map((doc) => ({
    slug: doc.data().slug,
  }));
}

// 2. ELIMINAMOS EL REVALIDATE Y MANTENEMOS TU COMPONENTE INTACTO
// Actualizamos la firma de la función para indicar que params es una Promesa
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // 1. Desenvolvemos la promesa de params (Requisito de Next.js 15+)
  const { slug } = await params;

  // 2. Buscar el artículo en Firebase usando el slug resuelto
  const postsRef = collection(db, "posts");
  const q = query(postsRef, where("slug", "==", slug));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    notFound();
  }

  const doc = querySnapshot.docs[0];
  const post = doc.data();
  const dateStr = post.date.toDate().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 3. Generar Datos Estructurados (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        articleSection: post.category,
        articleBody: post.excerpt,
        datePublished: post.date.toDate().toISOString(),
        author: {
          "@type": "Organization",
          name: post.author,
        },
      },
      {
        "@type": "LodgingBusiness",
        name: "Hotel La Joya",
        description:
          "El hospedaje ideal en Pachuca para explorar turismo y cultura.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pachuca",
          addressRegion: "Hidalgo",
          addressCountry: "MX",
        },
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto py-10 w-full px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-8">
        <Link
          href="/"
          className="text-sm font-bold text-[#E9A800] uppercase tracking-widest hover:underline"
        >
          ← Volver al inicio
        </Link>
      </div>

      <header className="mb-10 text-center">
        <span className="text-sm font-bold text-yellow-500 uppercase tracking-widest">
          {post.category}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-black uppercase mt-4 mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="text-sm text-gray-500 uppercase tracking-wider space-x-2">
          <span>Por {post.author}</span>
          <span>•</span>
          <time dateTime={post.date.toDate().toISOString()}>{dateStr}</time>
        </div>
      </header>

      {/* Imagen Principal Dinámica */}
      <div className="w-full aspect-video bg-slate-200 rounded-3xl shadow-md mb-12 overflow-hidden relative">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-400">
            Sin imagen disponible
          </div>
        )}
      </div>

      <section
        className="prose prose-lg prose-slate max-w-none text-gray-700 leading-relaxed mb-16"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <footer className="mt-16 border-t border-gray-200 pt-10">
        <HotelLaJoyaPromo />
      </footer>
    </article>
  );
}
