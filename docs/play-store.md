# Ktracho GO en Google Play: textos para Play Console

Respuestas listas para copiar en Play Console. Están basadas en lo que hace la app hoy (diciembre de 2026). Si cambian los datos que se guardan o los permisos, hay que actualizar este archivo, la política de privacidad (`client/src/Legal.jsx`) y el formulario de Seguridad de los datos al mismo tiempo: Google revisa que los tres coincidan.

- Paquete: `com.ktrachogo.app`
- Política de privacidad: https://ktrachogo.com/privacidad
- Términos: https://ktrachogo.com/terminos
- Eliminar la cuenta: https://ktrachogo.com/eliminar-cuenta

---

## 1. Ficha de Play Store (Crecer usuarios → Presencia en Play Store → Ficha principal)

**Nombre de la app** (máx. 30): `Ktracho GO`

**Descripción breve** (máx. 80):

```
Pide tu viaje en Honduras: tú propones el precio y los conductores responden.
```

**Descripción completa** (máx. 4000):

```
Ktracho GO es la app de viajes hecha para Honduras donde tú pones el precio.

¿CÓMO FUNCIONA?
1. Marca a dónde vas.
2. Propón cuánto quieres pagar.
3. Los conductores cercanos aceptan tu precio o te hacen una contraoferta.
4. Elige al conductor que prefieras, según su precio, su calificación y el tiempo que tarda en llegar.
5. Paga en efectivo al llegar.

PARA PASAJEROS
• Precio justo: tú decides cuánto ofrecer, sin tarifas escondidas.
• Ve en el mapa cómo llega tu conductor y sigue el viaje en tiempo real.
• Chat con el conductor dentro de la app: tu número de teléfono no se comparte.
• Guarda tus lugares favoritos (casa, trabajo…) para pedir más rápido.
• Viajes entre ciudades: publica tu viaje con fecha y hora y recibe ofertas.
• Historial de viajes y recibos con el recorrido real.

TU SEGURIDAD PRIMERO
• Todos los conductores envían su licencia, matrícula y foto, y el equipo de Ktracho GO los revisa antes de aprobarlos.
• Los conductores confirman su identidad con una selfie al conectarse.
• Comparte tu viaje en vivo con hasta 3 contactos de confianza.
• PIN de viaje opcional: el viaje solo empieza si le dices tu PIN al conductor.
• Opción «Solo conductoras» para pasajeras.
• Si el carro se desvía o se detiene demasiado tiempo, la app te pregunta si todo está bien y avisa al equipo si pides ayuda.
• Botón de emergencia que envía tu ubicación al equipo de Ktracho GO.

PARA CONDUCTORES
• Recibe solicitudes de viaje cerca de ti y decide cuáles aceptar o qué precio contraofertar.
• Sin jefe ni horario: te conectas cuando quieres.
• Revisa tus ganancias, propinas y horas conectado.
• Ofrece viajes entre ciudades.

Ktracho GO conecta a pasajeros con conductores independientes. Solo para mayores de 18 años.
¿Dudas o sugerencias? Escríbenos desde la app o a nuestro correo de soporte.
```

**Categoría:** Mapas y navegación
**Etiquetas sugeridas:** Viajes compartidos, Transporte
**Correo de contacto:** ktrachogo@gmail.com (o el de soporte)
**Sitio web:** https://ktrachogo.com

**Recursos gráficos que hay que preparar:**

| Recurso | Tamaño | Notas |
|---|---|---|
| Icono | 512 × 512 PNG, hasta 1 MB | El mismo del launcher, sin esquinas redondeadas: Google las recorta. |
| Gráfico de funciones | 1024 × 500 PNG o JPG | Logo y frase corta, por ejemplo «Tú pones el precio». |
| Capturas de teléfono | De 2 a 8, entre 320 y 3840 px, proporción 16:9 o 9:16 | Mapa pidiendo viaje, ofertas de conductores, viaje en curso, compartir viaje o PIN, pantalla del conductor. |

---

## 2. Contenido de la app (Políticas → Contenido de la app)

### Política de privacidad
`https://ktrachogo.com/privacidad` (versión 1.10 o posterior; ver la sección 5).

### Acceso a la app
Marcar: **«Todas o algunas funciones de mi app están restringidas»** y agregar instrucciones. El inicio de sesión es con teléfono y contraseña y no pide código, así que el revisor puede entrar con cuentas de prueba.

Crear **dos cuentas de prueba** en producción: un pasajero y un conductor **ya aprobado** y con saldo suficiente para recibir viajes. Las contraseñas las pones tú directamente en Play Console y no se guardan en este repo.

Texto para el campo de instrucciones:

```
La app requiere iniciar sesión con número de teléfono y contraseña (no pide código para entrar).

Cuenta de PASAJERO: teléfono ________ / contraseña ________
Cuenta de CONDUCTOR (ya aprobado): teléfono ________ / contraseña ________

Para probar un viaje completo, usa dos dispositivos:
1. Con la cuenta de conductor, toca «Ponerme disponible». La app pide una selfie para confirmar la identidad (puede ser cualquier foto de cara) y luego permiso de ubicación. Mientras el conductor está en línea aparece una notificación fija «Ktracho GO · En línea».
2. Con la cuenta de pasajero, elige un destino, propone un precio y toca pedir.
3. En el conductor aparece la solicitud: acéptala. El pasajero ve al conductor acercarse en el mapa.
El pago es en efectivo fuera de la app; no hay compras dentro de la app.
El servicio opera en Honduras; si estás en otro país, mueve el pin del mapa a Tegucigalpa.
```

### Anuncios
**No**, mi app no contiene anuncios.

### Clasificación de contenido (cuestionario IARC)
- Correo: ktrachogo@gmail.com
- Categoría: **Todos los demás tipos de apps** (no es juego, red social ni entretenimiento).
- Violencia, sexualidad, lenguaje grosero, drogas, apuestas: **No** a todo.
- ¿Los usuarios pueden interactuar o comunicarse entre sí? **Sí** (chat del viaje).
- ¿Comparte la ubicación del usuario con otros usuarios? **Sí** (pasajero y conductor durante el viaje y el enlace de viaje compartido).
- ¿Permite comprar productos digitales? **No**.
- ¿Es un navegador web o motor de búsqueda? **No**.

### Público objetivo y contenido
- Edades: **18 años o más** (solo esa casilla; los términos piden mayoría de edad).
- ¿Puede atraer a niños por error? **No**.

### Otras declaraciones
| Pregunta | Respuesta |
|---|---|
| App de noticias | No |
| App gubernamental | No |
| Funciones financieras | «Mi app no ofrece ninguna de estas funciones». El saldo del conductor es un pago de comisión al operador, no un servicio financiero. |
| App de salud | No |
| Rastreo de contactos COVID-19 | No |
| ID de publicidad | No. Firebase Messaging no lo usa; si Play Console avisa que el `.aab` declara `AD_ID`, hay que revisarlo antes de contestar. |

---

## 3. Seguridad de los datos (Políticas → Contenido de la app → Seguridad de los datos)

**Preguntas generales**
- ¿Tu app recopila o comparte alguno de los tipos de datos requeridos? **Sí**.
- ¿Todos los datos se encriptan en tránsito? **Sí** (HTTPS).
- ¿Ofreces una forma de solicitar la eliminación de datos? **Sí**, dentro de la app (Cuenta → Eliminar cuenta).
- URL para pedir la eliminación de la cuenta: `https://ktrachogo.com/eliminar-cuenta` (pasos en la app, solicitud por correo para quien ya no tiene la app, qué se borra y qué se conserva). Si cambia lo que borra `anonymizeUser` en `server/src/services/accounts.js`, hay que actualizar esa página.

**¿Se comparten datos con terceros?** **No.** Según la definición de Google, no cuenta como «compartir» enviar datos a proveedores que procesan en tu nombre (Railway, Firebase, Sentry, el proveedor de correo, Twilio, Photon/OSRM/OpenStreetMap) ni lo que el usuario decide compartir (el enlace de viaje y el SMS a contactos de confianza).

**Datos recopilados.** En todas las filas: recopilado **Sí**, compartido **No**, procesado de forma efímera **No**.

| Categoría → tipo | ¿Obligatorio u opcional? | Finalidades |
|---|---|---|
| Ubicación → **Aproximada** | Obligatorio | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Ubicación → **Precisa** | Obligatorio | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Información personal → **Nombre** | Obligatorio | Funciones de la app; Gestión de la cuenta |
| Información personal → **Dirección de correo electrónico** | Obligatorio | Gestión de la cuenta; Comunicaciones del desarrollador |
| Información personal → **ID de usuario** | Obligatorio | Funciones de la app; Gestión de la cuenta |
| Información personal → **Número de teléfono** | Obligatorio | Gestión de la cuenta; Prevención de fraudes, seguridad y cumplimiento |
| Información personal → **Otra información** (sexo, solo para «Solo conductoras»; datos del vehículo y placa) | Opcional | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Información financiera → **Otra información financiera** (recargas de saldo de conductores: monto, banco, referencia, comprobante) | Opcional (solo conductores) | Funciones de la app; Gestión de la cuenta |
| Mensajes → **Otros mensajes de la app** (chat del viaje) | Opcional | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Fotos y vídeos → **Fotos** (documentos y selfie de conductores, comprobantes) | Opcional (solo conductores) | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Contactos → **Contactos** (hasta 3 contactos de confianza que escribe el usuario) | Opcional | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Actividad en la app → **Otro contenido generado por el usuario** (calificaciones, comentarios, reportes) | Opcional | Funciones de la app; Prevención de fraudes, seguridad y cumplimiento |
| Actividad en la app → **Interacciones con la app** (horas conectado del conductor, historial de viajes) | Obligatorio | Funciones de la app; Estadísticas |
| Información y rendimiento de la app → **Registros de fallos** (Sentry) | Obligatorio | Estadísticas |
| Información y rendimiento de la app → **Diagnóstico** | Obligatorio | Estadísticas |
| ID del dispositivo u otros IDs (token de Firebase para notificaciones) | Opcional | Funciones de la app |

**No se recopila:** historial web, correos o SMS del teléfono, archivos del dispositivo, audio, calendario, salud, apps instaladas, ni contactos de la libreta del teléfono.

---

## 4. Permisos de servicio en primer plano (Políticas → Contenido de la app)

La app **no** pide `ACCESS_BACKGROUND_LOCATION`, así que **no** hay que llenar la declaración de «ubicación en segundo plano». Lo que sí declara (por el plugin `@capacitor-community/background-geolocation`) es un **servicio en primer plano de tipo `location`** (`FOREGROUND_SERVICE_LOCATION`). Play Console lo pide después de subir el primer `.aab`.

- Tipo de servicio: **Ubicación**.
- Caso de uso: **Compartir la ubicación del usuario / navegación** (el que más se parezca en la lista).

**Descripción** (copiar):

```
Ktracho GO es una app de viajes. Cuando un CONDUCTOR toca «Ponerme disponible» para recibir viajes, la app inicia un servicio en primer plano de ubicación con una notificación fija «Ktracho GO · En línea — Compartiendo tu ubicación para recibir viajes y que el pasajero te vea llegar».

El servicio es necesario para que el conductor siga recibiendo solicitudes cercanas y para que el pasajero vea en el mapa cómo se acerca el carro y el recorrido del viaje, aunque el conductor bloquee la pantalla o use otra app (por ejemplo, el navegador GPS) mientras maneja.

El servicio se detiene en cuanto el conductor toca «Desconectarme». Los pasajeros nunca lo usan: su ubicación solo se lee con la app abierta. No se usa para publicidad ni se vende.
```

**Video** (obligatorio, enlace de YouTube «no listado», de 30 a 60 segundos), grabado con la cuenta de conductor de prueba:
1. Abrir la app y tocar «Ponerme disponible» (se ve el permiso de ubicación).
2. Mostrar la notificación fija «Ktracho GO · En línea».
3. Bloquear la pantalla o cambiar de app.
4. En el celular del pasajero, mostrar que el carro sigue moviéndose en el mapa.
5. Tocar «Desconectarme» y mostrar que la notificación desaparece.

---

## 5. Política de privacidad: alineada con Android (versión 1.10)

La versión 1.10 de la política (`client/src/Legal.jsx`, 18 de diciembre de 2026) corrigió lo que no coincidía con la app de Android:

1. **Ubicación:** explica que el conductor disponible sigue compartiendo la ubicación con la pantalla bloqueada (servicio en primer plano con la notificación «Ktracho GO · En línea») hasta que toca «Desconectarme», y que a los pasajeros nunca se les lee con la app cerrada.
2. **Firebase Cloud Messaging (Google):** aparece entre los proveedores, porque recibe el identificador del dispositivo y el texto del aviso.
3. **Sentry y reportes de errores:** están descritos (sin nombre, teléfono ni correo) y aparecen entre los proveedores.

`TERMS_VERSION` quedó en `1.10`: a los usuarios actuales les sale el aviso de términos nuevos (`TermsUpdate.jsx`) con este resumen. Si vuelve a cambiar algo de lo declarado en la sección 3, hay que actualizar la política otra vez.

---

## 6. Orden recomendado

1. Publicar en Railway la política de privacidad v1.10 (sección 5).
2. Crear las 2 cuentas de prueba (pasajero y conductor aprobado).
3. Poner los 4 secretos en GitHub y ejecutar el workflow **«App de Android (Play Store)»**, con nombre de versión `1.0`.
4. Llenar el **Contenido de la app** (sección 2, Seguridad de los datos y servicio en primer plano).
5. Llenar la **Ficha de Play Store** y subir los gráficos.
6. **Prueba interna:** subir el `.aab` y probarlo en tu celular.
7. **Prueba cerrada:** al menos 12 testers durante 14 días seguidos. Es obligatoria para cuentas personales.
8. Solicitar el acceso a **Producción**.

**Riesgo a tener en cuenta:** la app carga `https://ktrachogo.com` dentro de Capacitor (`server.url`). Google a veces rechaza apps que «solo son un sitio web» por la política de funcionalidad mínima. Ayuda que tenga funciones nativas reales (GPS en segundo plano para el conductor y notificaciones push) y que la ficha y las capturas muestren la experiencia de app.
