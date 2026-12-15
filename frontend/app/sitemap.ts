import { MetadataRoute } from "next";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // URL base de tu sitio web (cámbiala cuando tengas tu dominio final)
  const baseUrl = "https://lajoyahoteles.com";

  // 1. Obtener todos los posts de Firebase
  const postsRef = collection(db, "posts");
  const querySnapshot = await getDocs(postsRef);

  // 2. Mapear los posts al formato del sitemap
  const postsUrls = querySnapshot.docs.map((doc) => {
    const post = doc.data();
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.date.toDate(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });

  // 3. Añadir rutas estáticas (como la página de inicio)
  const staticUrls = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
  ];

  return [...staticUrls, ...postsUrls];
}
