# Horizonte · Gargantua

Abre **Horizonte.html** con doble clic en un navegador con WebGL 2 y aceleración gráfica. Funciona sin conexión. Mueve el puntero o desliza el dedo para explorar el paralaje. La preferencia de movimiento reducido del sistema deja la vista en reposo.

## Proyecto editable

Con Node.js 22.12 o posterior, ejecuta los siguientes comandos desde la carpeta del proyecto.

```sh
npm ci
npm run dev
```

| Comando | Resultado |
| --- | --- |
| `npm test` | Verifica captura, escape, posición del observador y tiempo de vuelo. |
| `npm run build` | Genera el sitio para publicar en `dist/`. |
| `npm run preview` | Sirve la compilación localmente. |
| `npm run standalone` | Vuelve a generar `Horizonte.html` con el código y los estilos integrados. |

## Composición

Se conservan las posiciones, el campo visual de la cámara, la escala del agujero, la inclinación de la escena y las curvas de movimiento del entorno. La geometría de la costa sigue definida en `src/components/horizon/horizonLayout.js`. El agua, la casa, el molino, la camioneta y la pradera permanecen en los planos originales. Los indicadores de distancia del diseño son decorativos.

## Luz y tiempo

El motor conserva la métrica de Schwarzschild del proyecto. El gas orbita un agujero sin rotación propia. La rotación del gas y el giro del agujero son fenómenos distintos. La película utilizó también la métrica de Kerr para modelar el giro y el arrastre del espacio-tiempo. [James, von Tunzelmann, Franklin y Thorne, 2015](https://arxiv.org/abs/1502.03808).

- El integrador de cuarto orden en `src/physics/optics.js` calcula una tabla al iniciar la escena. Las muestras se concentran cerca del parámetro de impacto crítico, 3√3/2 radios de Schwarzschild. La idea de usar tablas para las trayectorias sigue el trabajo de [Bruneton, 2020](https://arxiv.org/abs/2010.08735).
- El programa de sombreado reconstruye el ángulo de observación a distancia finita, busca hasta tres cruces con el plano del disco y usa la dirección de salida de cada rayo para proyectar las estrellas. Los rayos capturados ocultan el fondo.
- El disco parte de la órbita circular estable más interna, a 3 Rₛ. El perfil térmico aproxima un disco delgado con tensión nula en el borde interior. El desplazamiento de frecuencia combina gravedad y movimiento orbital. Antes de comprimir las altas luces, la intensidad bolométrica se multiplica por la cuarta potencia de ese factor.
- Cada cruce utiliza su propio tiempo de emisión. Así, dos trayectorias que muestran el mismo gas pueden mostrarlo en instantes distintos. La cámara se aproxima como una secuencia de observadores estáticos. La escala de reproducción es ajustable en `src/config/universeConfig.js` mediante `timeScale`, en unidades de Rₛ/c por segundo. No se presupone una masa concreta.

El color, la turbulencia, el halo de las imágenes que quedan por debajo de un píxel y la franja diagonal que atraviesa la sombra se ajustaron artísticamente. La iluminación del lago usa una aproximación direccional. La escena no simula la dinámica del plasma ni la respuesta gravitatoria de la Tierra.

### Textura del gas

`src/shaders/gasBake.js` dibuja una sola vez, al iniciar, una textura periódica de 2048 × 1024. Guarda la densidad, los filamentos, la temperatura y la pendiente del relieve. El disco la lee en dos fases de flujo que se relevan, más una capa de detalle en los primeros planos. El brillo suave se comprime antes de aplicar la textura, de modo que el lado que se acerca conserva su detalle. El relieve recibe luz rasante desde el borde interior.

Las estrellas y nebulosas del espacio profundo consultan la misma tabla de trayectorias (`src/shaders/gargantuaRays.js`) y quedan ocultas detrás de la sombra y del disco. El fondo galáctico se hornea al iniciar en un mapa cúbico. En la vista completa de Gargantua desaparece el crepúsculo terrestre.

## Rendimiento

La resolución del cielo se ajusta por separado de la del primer plano. Las capas del lago, la vegetación y los edificios solo reservan la franja de pantalla que necesitan. El render de escritorio activa el resplandor HDR cuando la GPU admite el formato necesario. En móvil se aplica directamente la curva de color.

Las cuatro pruebas numéricas contrastan la tabla del procesador con integrales independientes y condiciones de captura y escape. No validan por sí solas el resultado visual de una GPU. El contador en pantalla mide la frecuencia de las llamadas de animación del navegador. La fluidez depende del dispositivo, el navegador, el tamaño de ventana y el modo de energía.

### Mediciones locales

Comparación del costo de dibujar el cielo con un procesador gráfico por software (SwiftShader), 960 × 600, mediana de 5 a 9 cuadros, sin posprocesado. Sirve para comparar versiones, no para predecir los FPS de una GPU real.

| Vista | Antes | Textura horneada |
| --- | --- | --- |
| Horizonte | 687 ms | 503 ms |
| Gargantua completo | 569 ms | 418 ms |

Las cifras siguientes corresponden a una versión anterior del sombreado.

Pruebas con Chrome sin interfaz, aceleración Metal en Apple M5 y WebGL 2. Las dimensiones indican el área de la ventana en píxeles CSS. Se dejó transcurrir 1,8 s antes de medir la cadencia de las llamadas a `requestAnimationFrame`. Las capturas se tomaron después de cada medición.

| Ventana | Densidad simulada | Versión | Intervalo | FPS medios |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 1× | ZIP original compilado | 5 s | 23 |
| 1440 × 900 | 1× | HTML mejorado | 6 s | 60 |
| 1728 × 1117 | 2× | HTML mejorado | 5 s | 49 |
| 1728 × 1117 | 2× | HTML mejorado, repetición | 10 s | 60 |
| 390 × 844 | 3× | HTML mejorado | 4 s | 60 |

La última fila simula el tamaño de un teléfono en el mismo Mac. El rendimiento de una GPU móvil puede variar. En la primera ejecución a 2× el sistema adaptativo redujo la resolución interna del cielo. En la segunda se mantuvo en 2207 × 1426. La resolución de la costa y las estructuras se calcula por separado.
