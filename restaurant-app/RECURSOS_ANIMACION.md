# Catálogo de Recursos de Animación Gratuita y Optimización UX

Este catálogo recopila más de 50 recursos gratuitos investigados, clasificados por categoría, con detalles técnicos para su integración en proyectos React + Vite + Tailwind.

## 1. Bibliotecas de Animación CSS (Ligeras y Compatibles)

Ideales para micro-interacciones, entradas de elementos y efectos hover sin peso de JavaScript.

| Recurso | URL | Peso (Gzip) | Compatibilidad | Caso de Uso | Integración |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Animatiss** | [xsgames.co/animatiss](https://xsgames.co/animatiss/) | ~2KB (CSS) | Evergreen | Entradas de texto, botones, tooltips | Copiar snippet CSS -> aplicar clase `.anim-fadeUp` |
| **Animista** | [animista.net](https://animista.net/) | ~3KB (CSS) | Evergreen | Entradas complejas, fondos, atención | Copiar keyframes -> `@keyframes scale-up...` |
| **Hover.css** | [ianlunn.github.io/Hover](https://ianlunn.github.io/Hover/) | ~8KB (CSS) | Evergreen | Botones, enlaces, iconos | `<button className="hvr-grow">` |
| **Magic Animations** | [minimamente.com/magic](https://www.minimamente.com/project/magic/) | ~14KB (CSS) | Evergreen | Transiciones de página, modales | `<div className="magictime puffIn">` |
| **CSShake** | [elrumordelaluz.github.io/csshake](https://elrumordelaluz.github.io/csshake/) | ~4KB (CSS) | Evergreen | Validación de formularios (error) | `<input className="shake-horizontal">` |
| **Hamburgers** | [jonsuh.com/hamburgers](https://jonsuh.com/hamburgers/) | ~2KB (CSS) | Evergreen | Iconos de menú móvil | `<button className="hamburger hamburger--spin">` |
| **SpinKit** | [tobiasahlin.com/spinkit](https://tobiasahlin.com/spinkit/) | ~1KB (CSS) | Evergreen | Loaders de carga minimalistas | Copiar HTML/CSS del spinner |
| **Loaders.css** | [connoratherton.com/loaders](https://connoratherton.com/loaders) | ~3KB (CSS) | Evergreen | Indicadores de carga variados | `<div className="loader-inner ball-pulse">` |
| **AnimXYZ** | [animxyz.com](https://animxyz.com/) | ~6KB (CSS) | Evergreen | Utilidades CSS para animaciones | `<div xyz="fade up">` |
| **WickedCSS** | [kristofferandreasen.github.io/wickedCSS](http://kristofferandreasen.github.io/wickedCSS/) | ~5KB (CSS) | Evergreen | Animaciones CSS divertidas | `<div className="wicked-slideUp">` |

## 2. Iconos y Micro-interacciones (SVG/JS)

Añaden vida a la interfaz con animaciones vectoriales nítidas y ligeras.

| Recurso | URL | Peso (Gzip) | Compatibilidad | Caso de Uso | Integración |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UseAnimations** | [useanimations.com](https://useanimations.com/) | ~15KB (Lib) | React/Web | Iconos de acción (menu, trash, loading) | `npm i useanimations`; `<UseAnimations animation={menu} />` |
| **Lordicon** | [lordicon.com](https://lordicon.com/) | ~20KB (Player) | Web Components | Iconos ilustrativos, empty states | `<lord-icon src="icon.json" trigger="hover">` |
| **LottieFiles** | [lottiefiles.com](https://lottiefiles.com/) | ~60KB (Player) | Web/React | Ilustraciones complejas, onboarding | `<Lottie animationData={animation} />` |
| **Boxicons** | [boxicons.com](https://boxicons.com/) | Font/SVG | Web | Iconos estáticos con clases de animación | `<i className="bx bx-tada-hover bx-user">` |
| **Phosphor Icons** | [phosphoricons.com](https://phosphoricons.com/) | React Lib | React | Iconos limpios, variantes fill/duotone | `<PhosphorLogo size={32} weight="fill" />` |
| **Feather Icons** | [feathericons.com](https://feathericons.com/) | React Lib | React | Iconos minimalistas | `<FeatherIcon className="animate-spin" />` |
| **Heroicons** | [heroicons.com](https://heroicons.com/) | React Lib | React | Iconos oficiales de Tailwind | Integración nativa SVG |
| **Remix Icon** | [remixicon.com](https://remixicon.com/) | Font/SVG | Web | Iconos de sistema neutrales | Clases CSS o SVG directo |
| **Tabler Icons** | [tablericons.com](https://tablericons.com/) | Font/SVG | Web | Iconos pixel-perfect | SVG directo o React Component |
| **Iconscout** | [iconscout.com/lotties](https://iconscout.com/lotties) | JSON (Lottie) | Web | Animaciones gratuitas de alta calidad | Player Lottie |

## 3. Fondos Animados y Generadores Visuales

Para secciones Hero y fondos inmersivos. Se recomienda usar con `prefers-reduced-motion`.

| Recurso | URL | Peso (Gzip) | Compatibilidad | Caso de Uso | Integración |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AnimatedBackgrounds** | [animatedbackgrounds.me](https://animatedbackgrounds.me/) | CSS/Canvas | Web | Fondos listos (ondas, partículas) | Copiar CSS/JS al componente |
| **Vanta.js** | [vantajs.com](https://www.vantajs.com/) | ~100KB (WebGL) | WebGL | Fondos 3D interactivos (Birds, Waves) | `VANTA.WAVES({ el: ref.current })` |
| **tsParticles** | [particles.js.org](https://particles.js.org/) | ~50KB | Canvas | Partículas, confeti, nieve | `<Particles options={config} />` |
| **Haikei** | [haikei.app](https://haikei.app/) | SVG (KB) | Web | Formas orgánicas, olas, blobs (estático/animable) | Exportar SVG -> `background-image` |
| **BGJar** | [bgjar.com](https://bgjar.com/) | SVG (KB) | Web | Generador de fondos SVG gratuitos | Código SVG inline o CSS |
| **Mesh Gradient** | [meshgradient.in](https://meshgradient.in/) | CSS/SVG | Web | Gradientes modernos y suaves | CSS `background: radial-gradient(...)` |
| **SVGBackgrounds** | [svgbackgrounds.com](https://www.svgbackgrounds.com/) | CSS/SVG | Web | Patrones SVG ligeros | CSS `background-image` |
| **PatternPad** | [patternpad.com](https://patternpad.com/) | SVG | Web | Patrones geométricos repetibles | Exportar SVG |
| **CSS Gradient** | [cssgradient.io](https://cssgradient.io/) | CSS | Web | Gradientes lineales/radiales | Código CSS |
| **Neumorphism.io** | [neumorphism.io](https://neumorphism.io/) | CSS | Web | Estilo "Soft UI" (sombras suaves) | Código CSS `box-shadow` |

## 4. Librerías de Animación JavaScript (Control Avanzado)

Para secuencias complejas, scroll animations y efectos físicos.

| Recurso | URL | Peso (Gzip) | Compatibilidad | Caso de Uso | Integración |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Framer Motion** | [framer.com/motion](https://www.framer.com/motion/) | ~30KB | React | Transiciones de layout, gestos, drag | `<motion.div animate={{ x: 100 }} />` |
| **Anime.js** | [animejs.com](https://animejs.com/) | ~6KB | JS | Timelines complejas, SVG morphing | `anime({ targets: '.el', translateX: 250 })` |
| **GSAP** | [greensock.com](https://greensock.com/) | ~23KB (Core) | JS | ScrollTrigger, animaciones profesionales | `gsap.to(".box", { x: 100, duration: 1 })` |
| **React Spring** | [react-spring.dev](https://react-spring.dev/) | ~12KB | React | Animaciones basadas en física | `useSpring({ opacity: 1 })` |
| **Motion One** | [motion.dev](https://motion.dev/) | ~4KB | JS | Animaciones ligeras con Web Animations API | `animate(".box", { x: 100 })` |
| **AOS** | [michalsnik.github.io/aos](https://michalsnik.github.io/aos/) | ~6KB | JS | Animaciones al hacer scroll (simple) | `data-aos="fade-up"` |
| **ScrollReveal** | [scrollrevealjs.org](https://scrollrevealjs.org/) | ~5KB | JS | Revelar elementos al scroll | `ScrollReveal().reveal('.headline')` |
| **Tilt.js** | [gijsroge.github.io/tilt.js](https://gijsroge.github.io/tilt.js/) | ~3KB | JS | Efecto parallax 3D en hover (tarjetas) | `VanillaTilt.init(ref.current)` |
| **AutoAnimate** | [auto-animate.formkit.com](https://auto-animate.formkit.com/) | ~2KB | React | Animaciones automáticas de listas (DOM) | `useAutoAnimate()` hook |
| **Rellax** | [dixonandmoe.com/rellax](https://dixonandmoe.com/rellax/) | ~2KB | JS | Parallax scrolling ligero | `new Rellax('.rellax')` |

## 5. Tipografía y Texto Animado

Para titulares impactantes y cifras dinámicas.

| Recurso | URL | Peso (Gzip) | Compatibilidad | Caso de Uso | Integración |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Typed.js** | [mattboldt.com/demos/typed-js](https://mattboldt.com/demos/typed-js/) | ~6KB | JS | Efecto de máquina de escribir | `new Typed('#el', { strings: [...] })` |
| **Splitting.js** | [splitting.js.org](https://splitting.js.org/) | ~3KB | JS/CSS | Dividir texto para animar letras/palabras | `Splitting();` + CSS |
| **Textillate** | [textillate.js.org](https://textillate.js.org/) | ~8KB | jQuery | Efectos de entrada/salida de texto | (Requiere jQuery - uso cauteloso) |
| **FitText** | [fittextjs.com](http://fittextjs.com/) | ~1KB | JS | Texto escalable responsive | Plugin JS |
| **TypeIt** | [typeitjs.com](https://www.typeitjs.com/) | ~4KB | JS | Typing effect avanzado | `new TypeIt("#el", { ... }).go()` |
| **React-Typed** | [npmjs.com/package/react-typed](https://www.npmjs.com/package/react-typed) | ~8KB | React | Wrapper de Typed.js para React | `<Typed strings={[...]} />` |
| **SpaceType** | [spacetypegenerator.com](https://spacetypegenerator.com/) | Generador | Canvas | Texto cinético experimental | Exportar video/GIF o recrear en Canvas |
| **CSS Glitch** | [codepen.io/tag/glitch-text](https://codepen.io/tag/glitch-text) | CSS | Web | Efecto glitch/cyberpunk | CSS puro (clip-path, keyframes) |
| **CountUp.js** | [inorganik.github.io/countUp.js](https://inorganik.github.io/countUp.js/) | ~2KB | JS | Animación numérica de contadores | `new CountUp('id', 100).start()` |
| **React CountUp** | [npmjs.com/package/react-countup](https://www.npmjs.com/package/react-countup) | ~3KB | React | Componente contador | `<CountUp end={100} />` |

---

## 5 Propuestas de Diseño Integradas

A continuación, se presentan 5 propuestas concretas que combinan estos recursos para crear experiencias únicas. Cada una incluye una descripción visual, los recursos utilizados y consideraciones de implementación.

### Propuesta 1: "Hero Vivo Premium"
**Concepto:** Un encabezado inmersivo que captura la atención de inmediato con movimiento suave y tipografía dinámica.
**Mockup Visual:** Fondo con ondas suaves (Vanta.js) en tonos naranja/crema. Título principal grande con la palabra clave ("Enamora", "Sorprende") cambiando estilo máquina de escribir (Typed.js). Botón de llamada a la acción con efecto de brillo/ripple (CSS).
**Recursos:**
- **Vanta.js (Waves):** Fondo dinámico.
- **Typed.js:** Texto cambiante.
- **Animatiss (FadeUp):** Entrada suave de elementos.
**Implementación:**
- Cargar Vanta.js dinámicamente solo en desktop (Lazy load).
- Usar Typed.js en un `useEffect` para el subtítulo.
- CSS modules para las animaciones de entrada.

### Propuesta 2: "Menú Interactivo 3D"
**Concepto:** Tarjetas de producto que responden al usuario, dando una sensación táctil y moderna.
**Mockup Visual:** Grilla de tarjetas de platos. Al pasar el mouse, la tarjeta se inclina suavemente siguiendo el cursor (Tilt.js) y la imagen del plato hace un ligero zoom. Botón de "Agregar" con micro-interacción de éxito (UseAnimations).
**Recursos:**
- **Tilt.js:** Efecto de inclinación 3D en hover.
- **UseAnimations (Plus/Check):** Feedback visual al añadir al carrito.
- **Lozad.js (o nativo):** Lazy loading de imágenes.
**Implementación:**
- Componente `Card` que inicializa Tilt.js en el `ref`.
- Estado local para cambiar el icono de "+" a "Check" al hacer clic.

### Propuesta 3: "Checkout Fluido"
**Concepto:** Un proceso de pago que reduce la fricción mediante feedback visual constante y animaciones de carga elegantes.
**Mockup Visual:** Formulario limpio. Al enfocar el campo de tarjeta de crédito, un icono animado (Lordicon/UseAnimations) muestra la tarjeta. Al enviar, el botón se transforma en un spinner (SpinKit) y luego en una confirmación de éxito.
**Recursos:**
- **UseAnimations (Credit Card):** Icono animado contextual.
- **SpinKit (Circle):** Loader CSS ligero.
- **AutoAnimate:** Transiciones suaves al mostrar errores o nuevos campos.
**Implementación:**
- `useAutoAnimate` en el contenedor del formulario.
- Renderizado condicional del icono basado en el foco del input.

### Propuesta 4: "Storytelling Visual (Nosotros)"
**Concepto:** Contar la historia de la marca mediante scroll, donde los elementos aparecen y se animan a medida que el usuario lee.
**Mockup Visual:** Texto que se revela palabra por palabra o línea por línea (Splitting.js + AOS). Fondo con formas orgánicas estáticas (Haikei) que tienen una animación de flotación CSS muy lenta.
**Recursos:**
- **AOS (Animate On Scroll):** Revelado de secciones.
- **Splitting.js:** Animación de texto avanzada.
- **Haikei (SVG):** Fondos vectoriales.
**Implementación:**
- Inicializar AOS en el layout principal.
- SVG de fondo posicionado con `z-index: -1` y animación CSS `float`.

### Propuesta 5: "Dashboard de Usuario Dinámico"
**Concepto:** Un panel personal para el cliente donde las estadísticas (pedidos, favoritos) cobran vida.
**Mockup Visual:** Contadores que suben rápidamente desde 0 hasta el valor real (CountUp.js). Gráficos sencillos animados (SVG CSS). Iconos de estado de pedido (LottieFiles) que muestran si está "cocinando" o "en camino".
**Recursos:**
- **CountUp.js:** Animación de números.
- **LottieFiles (Delivery/Cooking):** Estado visual del pedido.
- **CSS Grid/Flex:** Layout responsivo animado con transiciones CSS.
**Implementación:**
- Componente `StatCard` con CountUp.
- Player de Lottie ligero para los estados del pedido.

---

**Nota sobre Rendimiento y Accesibilidad:**
Todos los recursos seleccionados permiten:
1.  **Lazy Loading:** Carga bajo demanda (especialmente JS pesado como Vanta o Lottie).
2.  **Prefers-Reduced-Motion:** Respetar la configuración del usuario para desactivar movimientos bruscos.
3.  **Optimización:** Pesos controlados (<50KB para la mayoría de librerías críticas).
