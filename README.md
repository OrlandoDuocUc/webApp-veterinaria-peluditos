# Landing "Veterinaria Peluditos"

Página estática con la información y agenda de la veterinaria Peluditos. Incluye secciones de servicios, equipo, reservas y contacto, además de interactividad básica en JavaScript.

## ¿Qué hay en la landing?
- **Header fijo con navegación y CTA**: logo, menú ancla a secciones, botón de emergencias 24/7 y botón “Reservar Cita”. Menú hamburguesa para móvil.
- **Hero**: titular principal, beneficios rápidos (24/7, expertos, trato amoroso) y botones para agendar o llamar, con imagen principal.
- **Servicios**: grilla de tarjetas con iconos, descripción, lista de prestaciones y precios/leyendas (consultas, vacunación, cirugías, emergencias, peluquería, diagnósticos).
- **Equipo**: texto de experiencia, estadísticas (años, mascotas atendidas, disponibilidad), lista de especialidades y dos imágenes con overlays.
- **Reservas**: bloque informativo (beneficios y contacto de emergencia) y formulario de cita con datos del dueño/mascota, servicio, fecha-hora y comentarios; muestra nota de confirmación por WhatsApp.
- **Contacto**: datos de ubicación, teléfonos, emails, WhatsApp y horarios en grilla; tarjeta con enlace a Google Maps.
- **Footer**: resumen de marca, enlaces a servicios, contacto rápido, línea de emergencias y links legales.

## Funcionalidades en `script.js`
- **Menú móvil**: abre/cierra el hamburguesa, bloquea scroll y cierra al hacer clic fuera o con Escape.
- **Scroll suave** y header con sombra/color al hacer scroll.
- **Formulario de citas**:
  - Validación en tiempo real (nombre, teléfono, email, tipo de mascota/servicio, fecha y hora en horario hábil).
  - Ajuste de fechas (mínimo hoy, máximo +3 meses) y validación de días/horarios hábiles.
  - Simula el envío con loader, notificación de éxito y modal de confirmación con los datos de la cita (reemplazar por integración real a backend/mail/WhatsApp).
- **Animaciones**: IntersectionObserver añade clases `animate-in` a tarjetas, beneficios y estadísticas; contadores preparados para animarse al entrar en vista.
- **Emergencias**: listeners en botones/teléfonos de emergencia, listos para trackear clics (ej. con `gtag` si está disponible).
- **Notificaciones y modal**: componentes generados dinámicamente para feedback al usuario.

## Cómo correrla
Es un sitio estático: abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático (ej. `npx serve .`).

## Ajustes rápidos sugeridos
- Reemplaza textos de contacto (teléfonos, correos, dirección) por los reales.
- Sustituye las imágenes en `/img` según tus recursos.
- Implementa el envío real del formulario en `submitAppointment` (fetch/AJAX, servicio de correo o API de WhatsApp) y ajusta los nombres de campos según necesites.
