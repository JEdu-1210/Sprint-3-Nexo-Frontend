# Instalación de NEXO

Gestor elegido: npm

Motivo: Elegí npm porque guarda las versiones de las dependencias en
`package-lock.json`. Con `npm ci` puedo repetir la instalación usando
las versiones registradas.

Instalación reproducible con npm: `npm ci`
Equivalente en pnpm: `pnpm install --frozen-lockfile`
Equivalente en Yarn moderno: `yarn install --immutable`

Versión de Node utilizada: `v24.17.0`
