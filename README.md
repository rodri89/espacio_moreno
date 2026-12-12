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

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: compila con Vite y publica `dist/` por SSH (rsync, puerto 65002) en Hostinger, en `~/domains/espaciomoreno.com/public_html`.

Secret necesario en GitHub (Settings → Secrets and variables → Actions):

| Secret | Valor |
| --- | --- |
| `SSH_PASSWORD` | contraseña SSH de `u895805914` |
