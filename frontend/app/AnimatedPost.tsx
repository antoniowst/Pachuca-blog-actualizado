"use client"; // Le indica a Next.js que este componente usa interactividad del navegador

import { motion } from "framer-motion";
import Link from "next/link";

export default function AnimatedPost({
  post,
  index,
}: {
  post: any;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      // Animación: Si es par viene de la izquierda (-100px), si es impar de la derecha (100px)
      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }} // Se activa cuando el 15% del artículo es visible
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`group flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-10 lg:gap-14 items-center py-20 lg:py-28 border-b border-gray-200/60 last:border-0 first:pt-0 last:pb-0`}
    >
      {/* Contenedor de Imagen */}
      <div className="w-full lg:w-[55%] overflow-hidden rounded-3xl aspect-[16/10] bg-gray-100 shadow-lg transition-all duration-700 group-hover:shadow-2xl relative flex-shrink-0">
        <Link href={`/blog/${post.slug}`} className="block w-full h-full">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
        </Link>
      </div>

      {/* Contenedor de Texto */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center">
        <div className="mb-5 lg:mb-6">
          <span className="inline-block px-4 py-1.5 bg-[#E9A800]/10 text-[#E9A800] text-xs font-bold tracking-[0.2em] uppercase rounded-full">
            {post.category}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-extrabold tracking-tight text-gray-900 mb-5 lg:mb-6 transition-colors duration-300 group-hover:text-[#E9A800] leading-tight">
            {post.title}
          </h2>
        </Link>

        <p className="text-lg lg:text-xl text-gray-600 mb-8 lg:mb-10 leading-relaxed font-light line-clamp-4">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100/80">
          <div className="flex items-center gap-3 text-xs lg:text-sm text-gray-400 font-semibold uppercase tracking-widest">
            <span>{post.author}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E9A800]/60"></span>
            <time>{post.date}</time>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-bold group-hover:bg-[#E9A800] transition-colors duration-300 flex items-center gap-2"
          >
            Leer artículo{" "}
            <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
              →
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
