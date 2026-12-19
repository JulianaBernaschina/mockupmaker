# mockupmaker

Generador web de mockups fotográficos para portadas, revistas, redes sociales,
sitios web y afiches. La imagen se carga localmente y se proyecta en perspectiva
sobre la superficie de la plantilla seleccionada; la exportación es JPG a 300 ppp.

## Ejecutar

Sirve la carpeta como sitio estático, por ejemplo:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. No se envían los diseños cargados
a un servidor.

## Plantillas fotográficas

Las fotografías de muestra están en `assets/templates/`. Se obtuvieron de
Unsplash y se distribuyen bajo la [licencia de Unsplash](https://unsplash.com/license).
Las áreas de impresión de cada plantilla están definidas en `app.js`; al añadir
otra fotografía, configura allí los cuatro vértices de su superficie.

El enlace de Mockup World abre el catálogo original filtrado por categoría. Sus
descargas son PSD alojados por los creadores: revisa la licencia de cada uno.
La app no copia ni redistribuye esos archivos; la aplicación automática actual
usa las plantillas fotográficas locales.