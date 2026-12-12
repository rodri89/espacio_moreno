# Espacio Moreno

Sitio web de Espacio Moreno (consultorios, Bahía Blanca). React + Vite.

## Desarrollo

```
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

Los datos editables (contacto, espacios, profesionales, horarios, obras sociales) están en `src/data/config.js`.
Las fotos del consultorio van en `public/img/consultorio-1.jpg` ... `consultorio-5.jpg`.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: compila con Vite y publica `dist/` por FTP en Hostinger.

Secrets necesarios en GitHub (Settings → Secrets and variables → Actions):

| Secret | Valor |
| --- | --- |
| `FTP_SERVER` | host FTP de Hostinger (hPanel → Archivos → Cuentas FTP) |
| `FTP_USERNAME` | usuario FTP |
| `FTP_PASSWORD` | contraseña FTP |
| `FTP_DIR` | (opcional) carpeta destino, por defecto `/public_html/` |
