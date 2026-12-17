# Premios 2026

Votación en vivo tipo Kahoot para los premios de fin de año: una pantalla de admin en la tele y los celus votan escaneando un QR. Usa Firebase Realtime Database y se publica como sitio estático (Vercel).


Archivos del sitio: `index.html`, `admin.html`, `comun.js` y `estilos.css`. `reglas.json` va en Firebase.

## 1. Firebase (la base en tiempo real, gratis)
1. Entrá a https://console.firebase.google.com y **creá un proyecto** (sin Google Analytics).
2. **Authentication → Comenzar → Método de acceso**. Habilitá:
   - **Anónimo** (para los que votan: no se registran ni dejan datos).
   - **Correo electrónico/contraseña** (para vos).
   Después, en la pestaña **Usuarios → Agregar usuario**, creá tu mail y una contraseña: es tu login de admin.
3. **Realtime Database → Crear base de datos** (cualquier ubicación, "modo bloqueado").
   En la pestaña **Reglas**, pegá `reglas.json`, reemplazá todas las veces que dice `MAIL_DEL_ADMIN` (son 8) por tu mail y tocá **Publicar**.
4. **⚙️ Configuración del proyecto → Tus apps → `</>` (Web)**. Registrá la app y copiá el bloque `firebaseConfig`.
   Pegá esos valores en `comun.js`, arriba de todo. Fijate que esté `databaseURL`: si no aparece, copiala de la página de Realtime Database.

## 2. Vercel
Desde la carpeta con los 4 archivos, corré:
```
npx vercel --prod
```
O importá este repo en vercel.com/new (Framework: Other, sin build). Cada push a `main` se publica solo.

## 3. Probar antes del asado
1. Abrí `https://TU-PROYECTO.vercel.app/admin.html` en la compu y entrá con tu mail.
2. **Editar premios**:
   - Cargá los **nominados** (uno por línea).
   - Agregá las **2 categorías que faltan**.
   - Elegí los **segundos** por premio (30 por defecto; 0 = cerrás vos).
   - Si un premio tiene sus propias opciones, cargalas en ese premio. Si no, usa la lista general.
3. **Fotos** (en el mismo "Editar premios"): cada nombre tiene su botón **Subir foto**. Conviene hacerlo desde el celu, abriendo `admin.html` ahí.
   - **Sticker:** subí la foto ya recortada, con fondo transparente, y queda con borde blanco.
     - iPhone: en Fotos, mantené apretada a la persona → **Compartir** → Guardar imagen.
     - Android: usá la opción de recortar objeto de la galería, o armá el sticker en WhatsApp y guardalo.
   - **Foto común:** se recorta sola en un círculo (centrada, un poco hacia arriba).
   - Si alguien no tiene foto, aparece con sus iniciales.
   - Las fotos se guardan achicadas (unos 5–20 KB cada una) y se pueden cambiar o quitar cuando quieras.
4. Escaneá el QR con tu celu y hacé una votación de prueba.
5. **Editar premios → Reiniciar votación** (tocalo 2 veces) para borrar la prueba.

## En el asado
- La compu, conectada a la tele, muestra `admin.html` en **Pantalla completa**. Todos escanean el QR.
- Por cada premio:
  1. Se abre la votación, corre la cuenta regresiva y todos votan desde el celu (pueden cambiar el voto hasta que cierre).
  2. Cuando termina el tiempo (o tocás **Cerrar votación**), la votación se cierra.
  3. Tocás **Revelar ganador**: hay suspenso en la tele y después aparece el ganador en la tele y en todos los celus.
  4. Tocás **Siguiente premio**.
- **Espacio** o **→** hace la acción principal (Empezar, Cerrar, Revelar, Siguiente).
- **Ir a…** salta a cualquier premio. **Reabrir votación** sirve si alguien no llegó a votar.
- Al final aparece el resumen con todos los ganadores y "la figura de la noche" (el que más premios ganó).

## A tener en cuenta
- **Anónimo:** cada celu vota con un ID al azar, sin nombre ni mail. Nadie ve los votos de otros, solo vos como admin, y como totales.
- **Trampa posible:** alguien podría votar dos veces abriendo otro navegador o una pestaña de incógnito. En un asado no debería pasar.
- El plan gratis de Firebase aguanta 100 celus conectados a la vez.
- El link de votar es la raíz (`/`). Nunca compartas `admin.html`, aunque sin tu contraseña igual no sirve.

## Ojo: el repo es público
- La config de Firebase que pegues en `comun.js` no es secreta (cualquier página de Firebase la muestra). Lo que protege los datos son las reglas.
- **No subas `reglas.json` con tu mail real.** Reemplazá `MAIL_DEL_ADMIN` solo en la consola de Firebase.
