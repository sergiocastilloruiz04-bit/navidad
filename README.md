# 🎄 Mensaje Oficial del Polo Norte para Ana 🎅

Una página web estática interactiva y humorística de Navidad para avisarle a **Ana** (con mucha broma y cariño) de que sus regalos se han retrasado por culpa de una incursión del **Grinch**.

---

## 🎨 Características principales

- ✉️ **Sobre Navideño Interactivo:** Incluye sello de cera pulsable y botón de abertura animado.
- 📜 **Carta Deslizable:** Con estética de pergamino, tipografía festiva y un comunicado oficial humorístico firmado por Papá Noel.
- 🚨 **Rastreador de la Misión en Vivo:** Botón interactivo para actualizar la persecución del Grinch a tiempo real.
- ❄️ **Efectos Visuales:** Caída de nieve fluida mediante Canvas y ráfaga de destellos/partículas festivas.
- 🎵 **Efecto Sonoro Mágico:** Sonido de campanillas sintetizado dinámicamente con Web Audio API (100% nativo, sin archivos de audio externos).
- 📱 **100% Responsivo & Mobile First:** Diseñado para adaptarse perfectamente a smartphones, tablets y pantallas de escritorio.
- 🚀 **Listo para GitHub Pages:** Estructura estática limpia con `index.html` en la raíz.

---

## 📁 Estructura del Proyecto

```
proyecto_navidad/
├── index.html   # Estructura principal y contenido de la carta
├── styles.css   # Diseños, colores navideños, tipografía y animaciones CSS
├── script.js   # Nieve en canvas, apertura del sobre, efectos sonoros y rastreador
└── README.md    # Documentación e instrucciones de despliegue
```

---

## 🛠️ Cómo previsualizar en local

1. Simplemente abre el archivo `index.html` en tu navegador preferido (doble clic o arrastrándolo a una pestaña).
2. O ejecuta un servidor local con Python / Node.js si lo prefieres:
   ```bash
   python3 -m http.server 8000
   ```
   Y accede a `http://localhost:8000` en tu navegador.

---

## 🚀 Instrucciones paso a paso para publicar en GitHub Pages

Para compartir esta página con Ana mediante una URL accesible desde cualquier teléfono o PC:

### Paso 1: Crear el repositorio en GitHub
1. Entra en [GitHub](https://github.com) y crea un nuevo repositorio público (por ejemplo, `carta-navidad-ana`).
2. **No** selecciones inicializar con README (ya tenemos este archivo).

### Paso 2: Subir el código desde tu terminal
Abre la terminal en la carpeta `/home/athenan/Proyectos/proyecto_navidad` y ejecuta:

```bash
cd /home/athenan/Proyectos/proyecto_navidad

# Inicializar Git y subir
git init
git add .
git commit -m "Inicializar página navideña para Ana"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/carta-navidad-ana.git
git push -u origin main
```

*(Reemplaza `TU_USUARIO` y `carta-navidad-ana` por tus datos reales de GitHub).*

### Paso 3: Activar GitHub Pages
1. Ve a tu repositorio en GitHub.
2. Haz clic en **Settings** (Configuración) ⚙️ en el menú superior.
3. En la barra lateral izquierda, selecciona **Pages**.
4. En **Build and deployment** -> **Source**, elige **Deploy from a branch**.
5. En **Branch**, selecciona `main` y la carpeta `/ (root)`, luego haz clic en **Save**.
6. ¡Listo! En un par de minutos, GitHub te dará un enlace público como:
   `https://tu-usuario.github.io/carta-navidad-ana/`

---

## ✏️ Personalizaciones opcionales

Si quieres cambiar el texto del mensaje o los chistes:
- Abre `index.html` y modifica la sección dentro de `<article class="letter">`.
- En `script.js` puedes añadir más mensajes graciosos en el array `statusList` dentro de `initGrinchTracker()`.

---

¡Disfrútalo y Feliz Navidad para Ana y toda la familia! 🎄🎁✨
