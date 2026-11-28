# Plan de Organización y Cronograma - FLISoL Medellín 2027

**Fecha objetivo:** Sábado 24 de abril de 2027 (cuarto sábado de abril, fecha tradicional de FLISoL en Latinoamérica).  
**Sede:** Por confirmar en Medellín (gestión prioritaria en MOVA, universidades locales y centros de innovación).  
**Modalidad:** Presencial, entrada libre con control de aforo.

---

## 1. Roles y comités mínimos

Un comité organizador pequeño (6 a 12 personas) puede ejecutar un FLISoL sólido si cada frente tiene una persona responsable y un suplente:

| Frente | Responsabilidades principales | Entregable clave |
| --- | --- | --- |
| **Coordinación general** | Cronograma, reuniones quincenales, relación con FLISoL Colombia (`flisol.info`), código de conducta y cierre. | Registro oficial en `flisol.info/FLISOL2027/Colombia/Medellín` |
| **Sede y logística** | Cartas de solicitud de espacio, visita técnica, permisos de ingreso, señalización, multitomas y sonido. | Carta de confirmación de sede y plano de espacios |
| **Contenido y ponencias** | Convocatoria CFP, revisión y selección de charlas/talleres, agenda oficial y acompañamiento a ponentes. | Agenda publicada y confirmada 4 semanas antes |
| **InstallFest** | Preparación de memorias USB booteables (Ubuntu, Fedora, Debian, Linux Mint), respaldos y soporte técnico. | Guía de instalación y kit de 10 a 15 memorias USB probadas |
| **Alianzas y patrocinio** | Contacto con comunidades (Ubuntu Colombia, grupos Python/PostgreSQL/Linux), empresas e instituciones. | Apoyo en refrigerios, difusión, equipos o material |
| **Comunicaciones y web** | Actualización del sitio en GitHub Pages (`assets/js/config-2027.js`), piezas gráficas y redes sociales. | Calendario de publicaciones y cobertura del evento |
| **Registro y certificados** | Formularios externos, check-in presencial el día del evento y generación del índice `SHA-256` de certificados. | Base validada y certificados en línea 72 horas después |

---

## 2. Cronograma mes a mes (Noviembre 2026 - Abril 2027)

### Fase 1: Arranque y gestión de sede (Noviembre - Diciembre 2026)
- [ ] Publicar este repositorio en GitHub Pages y configurar el dominio `flisolmedellin.org` si sigue bajo control de la comunidad.
- [ ] Convocar la primera reunión de organizadores en Telegram (`https://t.me/comunidadflisolmedellin`) y asignar responsables por frente.
- [ ] Crear los 4 formularios externos (Ponentes, Voluntarios, Aliados, Pre-registro) y pegar sus URLs en `assets/js/config-2027.js`.
- [ ] Enviar cartas formales de solicitud de sede al menos a 3 instituciones (ejemplo: MOVA, UPB, UdeA, ITM, UNAD o Ruta N) para no depender de una sola respuesta.
- [ ] Definir el código de conducta del evento y la identidad gráfica base 2027.

### Fase 2: Convocatorias abiertas (Enero - Febrero 2027)
- [ ] **15 de enero:** Lanzamiento oficial de la convocatoria de ponentes/talleres (CFP) y convocatoria de voluntarios e instaladores.
- [ ] **Finales de enero:** Confirmar la sede definitiva, aforo máximo por auditorio/aula y horarios de montaje y cierre.
- [ ] **Primera semana de febrero:** Registrar oficialmente la sede en `flisol.info/FLISOL2027/Colombia/Medellín`.
- [ ] **Febrero:** Gestionar apoyos en especie con aliados (refrigerios para ponentes y voluntarios, stickers, préstamo de regletas/extensiones, difusión universitaria).
- [ ] **28 de febrero:** Cierre inicial del CFP (con opción de extensión de 1 semana si faltan talleres prácticos).

### Fase 3: Curaduría y apertura de registro (Marzo 2027)
- [ ] **1 al 10 de marzo:** Evaluar propuestas, equilibrar niveles (introductorio, intermedio y avanzado) y notificar a ponentes seleccionados.
- [ ] **15 de marzo:** Publicar la agenda oficial 2027 en `index.html` y actualizar la sección de "Cómo llegar" con la sede confirmada.
- [ ] **20 de marzo:** Abrir el formulario de registro oficial de asistentes (con límite acorde al aforo de la sede).
- [ ] **Finales de marzo:** Reunión de inducción con voluntarios e instaladores; definir listado de distribuciones GNU/Linux y software libre para el InstallFest.

### Fase 4: Preparación técnica y difusión final (1 al 23 de abril de 2027)
- [ ] **1 al 10 de abril:** Visita técnica a la sede (proyectores HDMI/USB-C, micrófonos, conectividad Wi-Fi/cableada, puntos eléctricos para InstallFest).
- [ ] **10 al 15 de abril:** Descargar y verificar con checksum las ISOs de las distribuciones; preparar memorias USB con Ventoy y respaldo de software libre multiplataforma.
- [ ] **15 al 20 de abril:** Enviar correo de confirmación a ponentes (horario de llegada, pruebas de presentación) y recordatorio a asistentes (recomendación de hacer copia de seguridad antes del InstallFest).
- [ ] **22 de abril:** Imprimir señalización básica (salas, registro, zona InstallFest, código QR de asistencia) y preparar lista de check-in offline por si falla internet en la sede.

### Fase 5: Día del evento (Sábado 24 de abril de 2027)
- [ ] **07:45 AM:** Llegada de equipo organizador y voluntarios; montaje de mesa de registro, pruebas de audio/video y estación de InstallFest.
- [ ] **08:30 AM:** Apertura de registro de asistentes y entrega de escarapelas o control de ingreso.
- [ ] **09:00 AM:** Bienvenida y apertura oficial de FLISoL Medellín 2027.
- [ ] **09:15 AM - 01:00 PM / 04:00 PM:** Desarrollo de conferencias, talleres y mesas de instalación (según horario aprobado por la sede).
- [ ] **Cierre:** Conversatorio comunitario, fotografía grupal y desmontaje dejando las instalaciones impecables.

### Fase 6: Cierre y memoria (25 al 30 de abril de 2027)
- [ ] Consolidar el CSV de asistencia validada (asistentes, ponentes, voluntarios, organizadores y aliados).
- [ ] Ejecutar `python3 scripts/generar_indice_certificados.py` y publicar el índice `SHA-256` en GitHub Pages.
- [ ] Enviar agradecimientos formales a la sede, ponentes, voluntarios y patrocinadores.
- [ ] Publicar fotos, presentaciones o grabaciones en YouTube y actualizar la sección de memoria en el sitio web.
- [ ] Hacer una breve retrospectiva escrita (qué funcionó y qué mejorar para 2028).

---

## 3. Checklist técnico mínimo para elegir sede

Antes de confirmar una sede, verifica estos 7 puntos:

1. **Acceso en transporte público:** idealmente cerca de una estación del Metro o rutas principales.
2. **Espacios diferenciados:** mínimo 1 auditorio principal (80 a 150 personas) y 1 sala adicional para talleres o zona de InstallFest.
3. **Energía eléctrica:** disponibilidad de tomas y permiso para llevar regletas/multitomas en la zona de instalación de equipos.
4. **Conectividad:** Wi-Fi o punto de red para ponentes e instaladores (y contemplar contingencia offline con repositorios/ISOs locales).
5. **Audio y proyección:** proyector o pantalla con adaptadores HDMI, sonido y al menos 2 micrófonos.
6. **Control de ingreso:** claridad sobre si la sede exige listado previo de cédulas para portería (muy común en universidades y entidades públicas).
7. **Sin costo de alquiler:** convenio de apoyo comunitario/educativo a cambio de reconocimiento como sede oficial de FLISoL Medellín 2027.
