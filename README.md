---
# App Clima Disney
  
  Proyecto frontend que muestra el clima de distintas ciudades inspiradas en Disney.


---
  ## Tecnologías usadas

   - HTML
   - CSS
   - Bootstrap
   - JavaScript
   - Open-Mateo API
   

   

 ## Funcionalidades

  - Visualización de ciudades en tarjetas
  - Iconos dinámicos según temperatura
  - Página de detalle con información completa
  - Diseño responsive

 Repositorio en GitHub
 


## Metodologias aplicadas
- BEM para organizacion de clases CSS
- SASS para modularizacion (variables, mixins, parciales)
- Bootstrap para layaut responsive

## Mejoras implementadas 
- Se aplicó metodología BEM para estructurar los estilos
- Se integró SASS para modularizar el CSS (variables, mixins y parciales)
- Se utilizó Bootstrap para simplificar el layout y hacerlo responsive
- Se gestionó el proyecto con Git y GitHub mediante commits descriptivos


## Demo en linea
[ ver aplicacion en GitHub](https://ruth0489.github.io/clima-disney/)

## Modelado de datos

Los datos se almacenan en un arreglo de objetos llamado ciudades.

Cada ciudad contiene:
- id
- nombre
- temperatura actual
- estado actual
- humedad
- viento
- imagen
- pronóstico semanal

El pronóstico semanal es un arreglo con:
- día
- temperatura mínima
- temperatura máxima
- estado del clima

## Estadísticas calculadas

La aplicación calcula automáticamente:
- temperatura mínima semanal
- temperatura máxima semanal
- temperatura promedio
- cantidad de días soleados
- cantidad de días lluviosos
- cantidad de días nublados
- cantidad de días nevados
- resumen del clima semanal

## Clases Utilizadas

###
clase que representa cada ciudad/lugar de la aplicación.

Propiedades
- nombre
- latitud
- longitud
- imagen

### WeatherApp
Clase pricipal encargada de:
- Obtener datos desde la API
- Renderizar Home
- Renderizar detalles
- Calcular estadisticas
- Generar alertas climáticas
- Manejar errores de carga

## API utilizada

Open-Meteo:

https://open.meteo.com/

La aplicacion utiliza fetch() y async/ await para optener datos reales del clima y pronostico semanal.

## Funcionalidades

- Clima actual en tiempo real
- Pronóstico semanal
- Estadisticas climáticas
- Alertas de clima
- Manejo de errores 
- Render dinamico del DOM
- Navegacion entre Home y Detalles

## Estadisticas calculadas

- Temperatura mínima
- Temperatura máxima
- Temperatura promedio
- Días soleados 
- Días lluviosos
- Días fríos




 ## Autor

 https://github.com/Ruth0489/clima-disney-bem-JavaScript
https://github.com/Ruth0489/clima-disney-bem-JavaScript-objetoXHR-api.git
 
Ruth
