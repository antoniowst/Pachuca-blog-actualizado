import cloudscraper
import requests
from bs4 import BeautifulSoup
import firebase_admin
from firebase_admin import credentials, firestore
import uuid
import datetime
import time  
from ddgs import DDGS

# ==========================================
# CONFIGURACIÓN DE FIREBASE
# ==========================================
cred = credentials.Certificate("serviceAccountKey.json")
if not firebase_admin._apps:
    firebase_admin.initialize_app(cred)
db = firestore.client()

# ==========================================
# BUSCADOR DINÁMICO DE IMÁGENES (100% CONTEXTUAL)
# ==========================================
def obtener_imagen_contextual(titulo_articulo):
    """Busca una imagen en internet basada exclusivamente en el contexto del título."""
    palabras_comunes = ["el", "la", "los", "las", "un", "una", "que", "debes", "probar", "en", "hidalgo", "pachuca", "para", "como", "¡toma", "nota!", "este", "esta", "es"]
    palabras = titulo_articulo.lower().split()
    palabras_clave = [p for p in palabras if p not in palabras_comunes]
    query = " ".join(palabras_clave) if palabras_clave else titulo_articulo
    
    # ⏳ PAUSA ESTRATÉGICA: Esperamos 2.5 segundos para evitar el Error 403 (Ratelimit)
    time.sleep(2.5)
    
    try:
        # Búsqueda posicional correcta para la nueva versión de DDGS
        resultados = DDGS().images(
            f"{query} Pachuca Hidalgo",
            region="mx-es", 
            safesearch="on",
            max_results=1
        )
        
        if resultados and len(resultados) > 0:
            return resultados[0]['image']
            
    except Exception as e:
        print(f"⚠️ No se pudo buscar imagen para '{titulo_articulo}': {e}")
        
    # Fallback arquitectónico en caso extremo de que falle la red
    return "https://images.unsplash.com/photo-1518998053401-a4149e6f7b19?q=80&w=800&auto=format&fit=crop"

# ==========================================
# 1. GASTRONOMÍA (Asignación Contextual)
# ==========================================
def scrape_gastronomia():
    print("🌮 [1/4] Extrayendo Gastronomía...")
    url = "https://www.turisticahidalgo.com/item/37-platillos-de-hidalgo.html"
    eventos = []
    try:
        scraper = cloudscraper.create_scraper()
        response = scraper.get(url, timeout=15)
        soup = BeautifulSoup(response.content, 'html.parser')
        
        titulos = soup.find_all(['h2', 'h3', 'h4'])
        for nodo_titulo in titulos:
            titulo_texto = nodo_titulo.get_text(strip=True)
            if len(titulo_texto) < 5 or "PLATILLOS" in titulo_texto: continue
                
            nodo_desc = nodo_titulo.find_next('p')
            descripcion = nodo_desc.get_text(strip=True) if nodo_desc else f"Prueba el delicioso platillo: {titulo_texto}"
            if len(descripcion) < 20: continue
            
            # Asignación de imagen 100% contextual
            print(f"   Buscando contexto para: {titulo_texto}...")
            imagen_contextual = obtener_imagen_contextual(titulo_texto)
            
            eventos.append({
                "id": str(uuid.uuid4()),
                "title": titulo_texto.upper(),
                "excerpt": descripcion[:140] + "...",
                "content": f"<p>{descripcion}</p>",
                "category": "Gastronomía",
                "author": "Turística Hidalgo",
                "date": datetime.datetime.now(),
                "slug": str(uuid.uuid4())[:6] + "-gastro-" + titulo_texto.lower().replace(" ", "-")[:15],
                "imageUrl": imagen_contextual
            })
            if len(eventos) >= 4: break
            
        print(f"✅ {len(eventos)} platillos extraídos y contextualizados.")
    except Exception as e:
        print(f"❌ Error en Gastronomía: {e}")
    return eventos

# ==========================================
# 2. AGENDA (Asignación Contextual)
# ==========================================
def scrape_agenda():
    print("📅 [2/4] Extrayendo Agenda (RSS)...")
    url = "https://news.google.com/rss/search?q=eventos+cultura+feria+pachuca&hl=es-419&gl=MX&ceid=MX:es-419"
    eventos = []
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.content, 'xml')
        articulos = soup.find_all('item')
        
        for art in articulos[:4]: 
            titulo = art.title.text.split(" - ")[0] if art.title else "Evento"
            enlace = art.link.text if art.link else "#"
            descripcion = f"Descubre todos los detalles de: {titulo}. Consulta horarios y disponibilidad."
            
            print(f"   Buscando contexto para: {titulo}...")
            imagen_contextual = obtener_imagen_contextual(titulo)
            
            eventos.append({
                "id": str(uuid.uuid4()),
                "title": titulo.upper(),
                "excerpt": descripcion,
                "content": f"<p>{descripcion}</p><p><a href='{enlace}' target='_blank'>Ver nota oficial</a></p>",
                "category": "Agenda",
                "author": "Radar de Eventos",
                "date": datetime.datetime.now(),
                "slug": str(uuid.uuid4())[:6] + "-agenda",
                "imageUrl": imagen_contextual
            })
        print(f"✅ {len(eventos)} eventos extraídos y contextualizados.")
    except Exception as e:
        print(f"❌ Error en Agenda: {e}")
    return eventos

# ==========================================
# 3. TURISMO (Asignación Contextual)
# ==========================================
def scrape_turismo():
    print("🏛️ [3/4] Extrayendo Patrimonio (Wiki API)...")
    lugares = ["Reloj_Monumental_de_Pachuca", "Parque_nacional_El_Chico", "Plaza_Independencia_(Pachuca)"]
    eventos = []
    for lugar in lugares:
        url = f"https://es.wikipedia.org/api/rest_v1/page/summary/{lugar}"
        try:
            response = requests.get(url, headers={'User-Agent': 'MiBlog/1.0'})
            if response.status_code == 200:
                data = response.json()
                titulo = data.get("title", lugar.replace("_", " "))
                resumen = data.get("extract", "Sitio histórico.")
                
                print(f"   Buscando contexto para: {titulo}...")
                imagen_contextual = obtener_imagen_contextual(titulo)
                
                eventos.append({
                    "id": str(uuid.uuid4()),
                    "title": titulo.upper(),
                    "excerpt": resumen[:140] + "...",
                    "content": f"<p>{resumen}</p>",
                    "category": "Patrimonio",
                    "author": "Cultura e Historia",
                    "date": datetime.datetime.now(),
                    "slug": str(uuid.uuid4())[:6] + "-turismo",
                    "imageUrl": imagen_contextual
                })
        except Exception as e:
            print(f"❌ Error en Turismo: {e}")
    print(f"✅ {len(eventos)} lugares extraídos y contextualizados.")
    return eventos

# ==========================================
# 4. GUÍAS PRÁCTICAS (Asignación Contextual)
# ==========================================
def generar_guia_practica():
    print("🧭 [4/4] Generando Guía Práctica...")
    url = "https://api.open-meteo.com/v1/forecast?latitude=20.1169&longitude=-98.7332&current_weather=true"
    eventos = []
    try:
        response = requests.get(url)
        if response.status_code == 200:
            clima = response.json().get("current_weather", {})
            temp = clima.get("temperature", "Variable")
            
            tip = "Lleva ropa ligera para caminar por el centro." if isinstance(temp, (int, float)) and temp > 22 else "Lleva abrigo, el viento es frío hoy."
            
            print(f"   Buscando contexto para la Guía de Viaje...")
            imagen_contextual = obtener_imagen_contextual("Centro Urbano Calles")
            
            eventos.append({
                "id": str(uuid.uuid4()),
                "title": "GUÍA DE VIAJE: CLIMA Y MOVILIDAD",
                "excerpt": f"Actualización del clima ({temp}°C) y tips prácticos de transporte y estacionamiento.",
                "content": f"<h3>Clima actual</h3><p>La temperatura es de <strong>{temp}°C</strong>. {tip}</p><h3>Movilidad</h3><p>Utiliza el Tuzobús para moverte por las arterias principales de la ciudad de forma rápida y segura.</p>",
                "category": "Guías Prácticas",
                "author": "Asistente de Viaje",
                "date": datetime.datetime.now(),
                "slug": str(uuid.uuid4())[:6] + "-guia",
                "imageUrl": imagen_contextual
            })
        print(f"✅ Guía generada y contextualizada con éxito.")
    except Exception as e:
        print(f"❌ Error en Guías: {e}")
    return eventos

# ==========================================
# SUBIDA A FIREBASE
# ==========================================
def upload_to_firestore(posts):
    if not posts: return
    coleccion = db.collection('posts')
    for post in posts:
        coleccion.document(post['slug']).set(post)
        print(f"💾 Guardado: {post['title']}")

if __name__ == "__main__":
    print("=== Iniciando Sistema con Contexto Visual ===")
    datos = scrape_gastronomia() + scrape_agenda() + scrape_turismo() + generar_guia_practica()
    upload_to_firestore(datos)
    print("=== Proceso finalizado ===")