# Flujo de Registro y Certificados 100% Compatible con GitHub Pages

Dado que GitHub Pages aloja únicamente archivos estáticos (HTML, CSS y JavaScript) sin PHP ni bases de datos, este flujo resuelve tanto el registro de asistentes como la emisión privada de certificados con costo cero y cumplimiento de buenas prácticas de protección de datos.

---

## 1. Arquitectura recomendada

1. **Pre-registro (antes del evento):** Formulario externo (Google Forms, Nextcloud Forms o Tally) enlazado desde `assets/js/config-2027.js`.
2. **Validación presencial (el día del evento):**
   - Opción A (simple): Hoja de cálculo compartida con el equipo de registro marcando la columna `Asistio = SI` al ingreso.
   - Opción B (rápida en puerta): Código QR visible únicamente dentro del auditorio que abre un formulario corto de "Confirmación de asistencia presencial" (solo abierto durante el horario del evento).
3. **Exportación privada (después del evento):** Exporta únicamente las filas con asistencia confirmada a un archivo CSV local en tu computador (por ejemplo `privado/asistentes-2027.csv`). **Nunca subas el CSV real al repositorio público.**
4. **Generación del índice seguro (`SHA-256`):** Ejecuta el script incluido en este repositorio:
   ```bash
   python3 scripts/generar_indice_certificados.py privado/asistentes-2027.csv
   ```
   También puedes pasar varios CSV a la vez (por ejemplo, asistentes 2027 + ponentes 2027 + voluntarios 2027 + históricos):
   ```bash
   python3 scripts/generar_indice_certificados.py privado/asistentes-2027.csv privado/ponentes-2027.csv
   ```
5. **Publicación:** Sube únicamente el archivo generado `assets/js/certificados-index.js`:
   ```bash
   git add assets/js/certificados-index.js
   git commit -m "Publicar índice de certificados FLISoL 2027"
   git push
   ```

---

## 2. Formato del CSV de entrada

El archivo debe estar en UTF-8 con los siguientes encabezados:

```csv
identificador,nombre,tipo,anio,detalle,fecha_texto,sede
ana@ejemplo.com,Ana María Gómez,ASISTENTE,2027,,Sábado 24 de abril de 2027,Medellín - Colombia
carlos@ejemplo.com,Carlos Pérez,PONENTE,2027,Automatización con Ansible y Linux,Sábado 24 de abril de 2027,Medellín - Colombia
1012345678,Laura Restrepo,VOLUNTARIO,2027,,Sábado 24 de abril de 2027,Medellín - Colombia
```

- **`identificador`:** correo electrónico o documento de identidad con el que el participante consultará su certificado. El script normaliza espacios y mayúsculas automáticamente.
- **`nombre`:** nombre completo tal como se dibujará en el certificado.
- **`tipo`:** `ASISTENTE`, `PONENTE`, `VOLUNTARIO`, `PATROCINADOR` u `ORGANIZADOR`.
- **`anio`:** año de la edición (`2027`, `2026`, `2025`, `2024`).
- **`detalle`:** opcional. Ideal para el título de la ponencia o taller.
- **`fecha_texto`** y **`sede`:** opcionales; se imprimen en la parte inferior del certificado.

---

## 3. Cómo protege la privacidad (Ley 1581 de 2012)

- En el repositorio público solo se publica `assets/js/certificados-index.js`, que guarda el hash `SHA-256` de `anio|tipo|identificador|flisolmedellin`, nunca el correo ni el documento original.
- La carpeta `privado/` está ignorada en `.gitignore` para evitar subir archivos CSV con datos personales por accidente.
- El certificado se dibuja localmente en el navegador del participante usando `<canvas>`, sin enviar sus datos a servidores de terceros, y se puede descargar en **PNG de alta resolución (1600x1131 px)** o guardar como **PDF** con el botón de impresión.

---

## 4. Cómo probarlo hoy mismo

1. Genera el índice con el archivo de demostración:
   ```bash
   python3 scripts/generar_indice_certificados.py scripts/ejemplo-asistentes-2027.csv
   ```
2. Inicia el servidor local (`python3 -m http.server 8080`) y abre `http://localhost:8080/certificados/`.
3. Consulta con:
   - Identificador: `demo@flisolmedellin.org` | Tipo: `Asistente` | Año: `2027`
   - O `ponente-demo@flisolmedellin.org` | Tipo: `Ponente` | Año: `2027`
4. Antes de lanzar los certificados reales de 2027, simplemente regenera el índice usando tus CSV reales (sin incluir el CSV de ejemplo).
