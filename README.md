# FLISoL Medellín - Sitio Web Estático y Kit de Organización 2027

Sitio web estático de **FLISoL Medellín** (Festival Latinoamericano de Instalación de Software Libre) diseñado para alojarse gratuitamente y sin servidores externos en **GitHub Pages**, ya preparado para organizar la edición **FLISoL Medellín 2027** (sábado 24 de abril de 2027) conservando la memoria histórica de 2024, 2025 y 2026.

## Estructura del proyecto

```text
.
├── index.html                                         # Portada FLISoL 2027 (cuenta regresiva, convocatorias, temáticas y hoja de ruta)
├── ponencias-2026/index.html                          # Archivo completo de la edición 2026 en MOVA
├── ponencias-2025/index.html                          # Directorio filtrable de ponencias y talleres 2025
├── ponencias-2024/index.html                          # Archivo completo y buscable de las 23 charlas y talleres 2024 (UPB)
├── historico/index.html                               # Línea de tiempo de ediciones (2024 - 2027)
├── certificados/index.html                            # Generador estático de certificados (SHA-256 + Canvas PNG/PDF)
├── 404.html                                           # Página de error 404 personalizada
├── .nojekyll                                          # Desactiva procesamiento de Jekyll en GitHub Pages
├── .github/workflows/deploy.yml                       # Despliegue automático a GitHub Pages al hacer push a main
├── assets/
│   ├── css/styles.css                                 # Estilos principales (paleta oscura y acento #ffa646)
│   ├── js/config-2027.js                              # Configuración única para pegar URLs de formularios 2027 y sede
│   ├── js/main.js                                     # Menú móvil, cuenta regresiva, filtros y enlaces de formularios
│   ├── js/certificados.js                             # Validador SHA-256 y generador de certificados en navegador
│   ├── js/certificados-index.js                       # Índice público de hashes (sin correos ni cédulas en texto plano)
│   └── img/                                           # 31 imágenes locales recuperadas del archivo web
├── scripts/
│   ├── generar_indice_certificados.py                 # Convierte CSV de asistencia en índice SHA-256 estático
│   └── ejemplo-asistentes-2027.csv                    # Plantilla CSV de prueba
└── docs/organizacion-2027/
    ├── plan-y-cronograma.md                           # Plan maestro, comités y cronograma (nov 2026 - abr 2027)
    ├── plantillas-convocatorias.md                    # Campos de formularios, carta de sede, patrocinios y redes
    └── flujo-registro-y-certificados.md               # Guía completa de check-in y emisión de certificados sin servidor
```

## Primeros pasos para organizar FLISoL 2027

1. **Revisa el plan y cronograma:** lee `docs/organizacion-2027/plan-y-cronograma.md`.
2. **Crea los 4 formularios externos** (Ponentes, Voluntarios, Aliados y Pre-registro) usando la guía de campos en `docs/organizacion-2027/plantillas-convocatorias.md`.
3. **Conecta tus formularios al sitio:** abre `assets/js/config-2027.js` y pega las URLs dentro de `forms`. Mientras queden vacías, los botones redirigen automáticamente a correo o Telegram como respaldo.
4. **Publica en GitHub Pages:**
   ```bash
   git init -b main
   git add .
   git commit -m "Sitio FLISoL Medellín 2027 listo para GitHub Pages"
   git remote add origin https://github.com/<TU_USUARIO_U_ORG>/<TU_REPO>.git
   git push -u origin main
   ```
   En GitHub ve a **Settings > Pages > Source** y selecciona **GitHub Actions**.

## Dominio propio (`flisolmedellin.org`)

Si conservan el dominio en su registrador DNS:
1. Renombra `CNAME.example` a `CNAME` dejando únicamente `flisolmedellin.org`.
2. Configura los registros **A** hacia las IPs de GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Configura `flisolmedellin.org` en **Settings > Pages > Custom domain** y activa **Enforce HTTPS**.

## Vista previa local y prueba de certificados

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080` en tu navegador. Para probar el generador de certificados, entra a `http://localhost:8080/certificados/` y usa `demo@flisolmedellin.org` (Asistente, 2027) o `ponente-demo@flisolmedellin.org` (Ponente, 2027).
