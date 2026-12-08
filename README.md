# Felices 51 Años, Papá ☕💛

Página web interactiva creada por **Antony Stiven Salcedo Rodríguez** como regalo de cumpleaños número 51 para su papá, **Antony Nativel Salcedo Chávez** (nacido el 11 de diciembre de 1975 en Juanambú, Buesaco, Nariño, Colombia).

> *"Más que un padre, has sido mi amigo, mi héroe y el hombre cuyo ejemplo sigo cada día."*

---

## Características principales

- **Portada de bienvenida en dos vistas:** Dedicatoria inicial sobre un amanecer de Buesaco/Juanambú; al abrir el regalo se lanza confeti, comienza la lista de 29 canciones dedicadas y se despliega el homenaje completo.
- **Navbar fija y sistema estacional de hojas:** Barra superior siempre visible con progreso de lectura, control de stickers y selector de estación (`Auto`, Primavera, Verano, Otoño, Invierno). En escritorio el cursor es una hoja que cambia de color y deja estela de partículas; en celular cada toque suelta hojas estacionales.
- **Contador en vivo y barra de 0 a 11 meses:** Reloj en tiempo real desde el 11 de diciembre de 1975 (años, meses, días, horas, minutos, segundos y días totales) junto con una barra animada de 0 a 11 meses.
- **Fondos animados del campo nariñense:** 8 paisajes distintos (Juanambú, cafetales, manantial y bosque andino, Puente de Juanambú, Laguna de la Cocha, Santuario de Las Lajas, atardecer y noche en el cañón) con movimiento continuo, neblina, reflejos de agua y luciérnagas.
- **Historia familiar y 97 fotografías organizadas:** Línea de tiempo de 8 capítulos, carrusel automático cada 5 segundos, filtros por 11 categorías, búsqueda, enfoque automático a los rostros y visor completo (lightbox).
- **3 videos familiares con póster:** Recuerdos de la finca en Chachagüí con Rafita y Gary, el cumpleaños 50 y el homenaje del Día del Padre 2020 (pausan automáticamente la música de fondo al reproducirse).
- **50 razones y carta de cumpleaños:** Tarjetas filtrables con botón sorpresa, carta escrita de hijo a papá en papel rayado y 48 stickers ilustrados en `.webp` transparente (familia, abuelita Evelia, mascotas Rafa, Luna, Blue y Aurora, y símbolos de Nariño) que responden al tacto con diálogos propios.
- **Reproductor dual sincronizado:** Lista completa de 29 canciones con portadas y mini reproductor flotante inferior izquierdo, más botón rápido para volver arriba en la esquina inferior derecha.

---

## Stack tecnológico

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **Framer Motion**, **Swiper**, **Lucide React** y **Canvas Confetti**

---

## Estructura del proyecto

```text
Proyecto pagina/
├── public/
│   ├── chibis/        # 48 stickers ilustrados en WebP transparente (cero SVG)
│   ├── fondos/        # 8 paisajes de Nariño optimizados en WebP
│   ├── fotos/         # 97 fotografías familiares renombradas en 11 categorías
│   ├── icono/         # Favicon y Apple Touch Icon personalizados
│   ├── musica/        # 29 canciones MP3 y 29 portadas WebP
│   └── videos/        # 3 videos MP4 optimizados para web y 3 pósteres WebP
├── src/
│   ├── components/    # Secciones, reproductor, cursor de hojas, modales y stickers
│   ├── data/          # Catálogos tipados de fotos, canciones, videos, razones, carta e historia
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vercel.json
```

---

## Comandos locales

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## Créditos de fotografías de paisajes de Nariño (Wikimedia Commons)

Los fondos escénicos base utilizan fotografías con licencias abiertas de Wikimedia Commons (CC BY-SA 4.0 / CC BY-SA 3.0 / Dominio Público):
- *BUESACO NARIÑO.jpg*, *Puente Juanambú.jpg*, *Cañón de Juanambú.jpg*, *Laguna de la cocha.jpg*, *Santuario de Las Lajas, Ipiales, Colombia, 2015-07-21, DD 01.JPG*, *Atardecer en la union nariño.JPG*, *Cascada de la Reserva Natural Costa Rica en Janeiro, Buga.JPG*, y *Coffee farm in Colombia (4604545436).jpg*.

---

## Licencia

Distribuido bajo licencia MIT. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
