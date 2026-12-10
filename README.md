# Dos Hermanas, guía del pueblo

Una guía móvil de Dos Hermanas (Sevilla): agenda de fiestas, patrimonio, gastronomía, transporte, trámites y teléfonos útiles, en una web pensada para el móvil. Es un proyecto personal de aprendizaje y portfolio. **No es una aplicación oficial** y no está respaldada por el Ayuntamiento.

## Qué hace

- **Inicio:** escudo en 3D, tiempo actual y previsión, próximo evento, «Un rincón para hoy» y accesos rápidos (112, teléfonos, transporte, trámites, farmacia de guardia).
- **Agenda:** citas agrupadas por mes y por categoría, con lo que está en curso arriba. Cada cita se puede añadir al calendario (.ics) y compartir.
- **Visitar:** patrimonio, historia, cultura, gastronomía, naturaleza y deporte.
- **Info:** salud, transporte (tren, metro y autobús), trámites del Ayuntamiento y teléfonos.
- **Noticias** y **buscador global** que ignora tildes y mayúsculas.

## Tecnología

React · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · React Router · three.js (react-three-fiber) · Open-Meteo

## Decisiones de diseño y de código

- **Sistema de diseño propio** con tokens en Tailwind (`@theme`): rojo del escudo, blanco cal y tinta. Tipografías Bricolage Grotesque y Hanken Grotesk, autoalojadas con Fontsource.
- **Movimiento con propósito:** una sola entrada orquestada en la portada; el resto responde a gestos (indicador deslizante del menú y los filtros, acordeón de eventos). Respeta `prefers-reduced-motion`.
- **3D ligero:** el escudo se carga en diferido para no penalizar el resto de la app.
- **Datos tipados en `src/datos`**, separados de la interfaz, y un buscador que los recorre todos.
- **Fotos con fallback:** si falta una imagen, la interfaz se ve bien sin ella; cada foto muestra su crédito.
- **Accesibilidad:** etiquetas `aria`, foco visible y contraste cuidado.
- **Código legible:** nombres en español, componentes pequeños y una carpeta por responsabilidad.

## Estructura

```
src/
  components/   piezas reutilizables
  pages/        una página por ruta
  datos/        contenido tipado
  hooks/        lógica compartida
  utilidades/   buscador, calendario, fotos
public/fotos/   imágenes con licencia libre
```

## Cómo ejecutarlo

```bash
git clone https://github.com/maarcoslunna/dos-hermanas-guia.git
cd dos-hermanas-guia
npm install
npm run dev
```

Para verlo en el móvil: `npm run dev -- --host` y abre la dirección de red.

## Limitaciones y próximos pasos

- Los datos están escritos a mano (revisados en diciembre de 2026). Lo siguiente sería una API con panel de administración.
- Las noticias son enlaces fijos: leer feeds de medios requiere un servidor.
- Faltan fotos de algunos lugares y convertirla en PWA instalable.

## Fuentes y créditos

Ayuntamiento de Dos Hermanas, Fundación de Municipios Pablo de Olavide (UPO), Servicio Andaluz de Salud, Consorcio de Transporte Metropolitano, Metro de Sevilla y Renfe. Previsión del tiempo: Open-Meteo.com.

Las fotografías proceden de Wikimedia Commons, con su autor y su licencia (CC0, CC BY, CC BY-SA) indicados en la propia app y en `src/datos/creditos.ts`. El escudo es el del municipio y se usa solo con fines ilustrativos.

## Licencia

Código bajo licencia MIT. Las fotografías y el escudo conservan su licencia o sus derechos originales.

## Cómo lo construí

Desarrollado con la ayuda de Claude (Anthropic) como asistente de programación y de búsqueda de fuentes. Las decisiones de producto y diseño, y la revisión del contenido, son mías.

## Autor

**Marco Luna** · [GitHub](https://github.com/maarcoslunna) · [LinkedIn](https://www.linkedin.com/in/marcolunadev)