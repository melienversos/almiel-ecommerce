# ALMIEL — Prototipo Funcional de Tienda Online (E-Commerce)

> **Prototipo académico con datos de ejemplo** desarrollado para el curso de E-Commerce de la **Maestría en Marketing Digital**. No procesa transacciones ni cobros reales.

**ALMIEL** (*«Florecer en cada hoja»*) es una microempresa colombiana de papelería creativa de autor con posicionamiento **premium accesible**, enfocada en acompañar a las mujeres mediante la escritura consciente y el **Método FLORECER**.

---

## ✨ Funcionalidades principales

- **Identidad fiel al Manual de Marca ALMIEL:**
  - Paleta oficial: **Crema** (`#FFF3E6`), **Rosa pétalo** (`#FFCCDD`), **Frambuesa** (`#C11E5C`), **Verde oliva** (`#6B7F4D`) y **Amarillo miel** (`#FBB02A`).
  - Tipografías oficiales: **Nunito** (titulares y mensajes de marca) y **DM Sans** (textos, subtítulos y botones).
  - Logotipo oficial `almiel` en versiones frambuesa y crema respetando área de seguridad y proporciones.
- **Inicio (`index.html`):** barra promocional, hero editorial con agendas en cajas rígidas tipo libro de colección, propuesta de valor, 4 colecciones destacadas, productos más vendidos, resumen del Método FLORECER, 3 testimonios de clientas, adelanto del blog y suscripción al newsletter.
- **Catálogo interactivo (`catalogo.html`):** 8 productos realistas en pesos colombianos (agenda base a **$109.900 COP**), filtros combinables por colección de autor y tipo de producto, buscador en tiempo real y ordenamiento por precio o calificación.
- **Ficha de producto (`producto.html`):** galería interactiva con 2 a 3 fotografías editoriales por producto, descripción, materiales, medidas, encuadernación, estimador de envío por ciudad vía **mipaquete.com** y productos relacionados.
- **Carrito persistente (`carrito.html` + panel lateral):** guardado en `localStorage`, barra de progreso para envío gratis desde **$180.000 COP**, cotizador de envío simulado vía **mipaquete.com** (Coordinadora, Servientrega Express, Inter Rapidísimo) y cupones funcionales:
  - `FLORECER10` — 10% de descuento.
  - `BIENVENIDA` — $15.000 COP de descuento en compras desde $90.000 COP.
  - `ENVIOGRATIS` — Envío gratis en Colombia.
- **Checkout simulado (`checkout.html`):** botón rápido **«Autocompletar ejemplo (Isabella)»**, selección de transportadora vía **mipaquete.com**, elección de pago simulado con **Wompi** (Tarjeta, PSE o Nequi) o **Contraentrega**, validación de políticas legales y pantalla de confirmación imprimible con número de orden y guía simulada.
- **Nosotras y Método FLORECER (`nosotras.html`):** esencia de marca y explicación paso a paso de las tres fases (**Sembrar**: Focalizar, Liberar, Organizar → **Cultivar**: Registrar, Evaluar, Conectar → **Florecer**: Evolucionar, Reconocer) más su ciclo continuo.
- **Blog (`blog.html`):** 3 entradas completas sobre organización consciente, rituales de escritura y bienestar, con lector integrado y recomendaciones de producto.
- **FAQ y Políticas Legales (`politicas.html`):** acordeón de preguntas frecuentes, política de envíos (mipaquete.com), devoluciones y garantías, **Derecho de retracto (Ley 1480 de 2011 actualizada por la Ley 2439 de 2024 — reembolso máximo en 15 días calendario)**, **Tratamiento de datos personales (Ley 1581 de 2012)** y **canal visible de PQRS y Reversión del pago** con formulario simulado de radicación.
- **Accesibilidad y conversión:** diseño *mobile-first* responsive, navegación con teclado, contraste accesible, botón flotante de WhatsApp y enlaces a redes sociales.

---

## 📁 Estructura del proyecto

```text
almiel-ecommerce/
├── index.html             # Página de inicio
├── catalogo.html          # Catálogo con filtros por colección, tipo y búsqueda
├── producto.html          # Ficha detallada de producto con galería y especificaciones
├── carrito.html           # Carrito completo, envío simulado mipaquete.com y cupones
├── checkout.html          # Checkout simulado (Wompi / Contraentrega + confirmación)
├── nosotras.html          # Historia de marca y Método FLORECER
├── blog.html              # Blog de organización consciente y bienestar
├── politicas.html         # FAQ, envíos, devoluciones, Ley 1480/2011 y Ley 1581/2012
├── css/
│   ├── styles.css         # Tokens de marca, tipografía, header, footer, drawer y componentes
│   └── pages.css          # Estilos específicos de cada vista
├── js/
│   ├── data.js            # Catálogo (8 productos), colecciones, cupones, tarifas, blog y FAQ
│   ├── store.js           # Persistencia localStorage, lógica de carrito, descuentos y envío
│   ├── ui.js              # Shell global, drawer de carrito, toasts y botón WhatsApp
│   └── pages.js           # Controladores interactivos de cada página
├── assets/
│   ├── brand/             # Logotipo oficial de ALMIEL, favicon SVG y diagrama FLORECER
│   └── img/               # Fotografías editoriales de producto y estilo de vida
└── README.md              # Documentación del proyecto
```

---

## 🚀 Cómo verlo localmente

Este sitio está construido en **HTML, CSS y JavaScript puro** (sin dependencias ni backend).

1. Clona o descarga el repositorio:
   ```bash
   git clone https://github.com/<tu-usuario>/almiel-ecommerce.git
   cd almiel-ecommerce
   ```
2. Abre `index.html` directamente en tu navegador, o inicia un servidor estático local:
   ```bash
   python3 -m http.server 8080
   ```
   y abre `http://localhost:8080` en tu navegador.

---

## 🌐 Publicación en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio público llamado `almiel-ecommerce`.
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
4. En 1 a 2 minutos el sitio quedará publicado en `https://<tu-usuario>.github.io/almiel-ecommerce/`.

---

## 🎨 Créditos de identidad e imágenes

- **Logotipo, paleta de color, tipografía y diagrama del Método FLORECER:** proporcionados en el *Manual de Marca ALMIEL* y activos oficiales del proyecto.
- **Fotografías editoriales de producto y ambiente (`assets/img/*.jpg`):** generadas con inteligencia artificial (Nano Banana / Google Imagen) exclusivamente para este prototipo académico, siguiendo la dirección de arte de cajas edición especial tipo libro y la paleta oficial de ALMIEL. Libres de derechos de terceros para uso demostrativo.
- **Tipografías web:** [Nunito](https://fonts.google.com/specimen/Nunito) y [DM Sans](https://fonts.google.com/specimen/DM+Sans) vía Google Fonts (SIL Open Font License).

---

*Desarrollado como prototipo académico de e-commerce para ALMIEL · Colombia.*
