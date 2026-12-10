# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Archivo y símbolo: `package.json` -> `scripts.dev` inicia el laboratorio con Vite. `package-lock.json` registra las versiones de las dependecias
Prueba o captura: `node --version` mostró `v24.17.0`. Desde la carpeta `nexo-taller` ejecute `npm install` y `npm run dev`. Al abrir la direccion local de Vite, el catalogo mostro <18 héroes desponibles>
Qué aprendí: Al ejecutar `npm i` desde `nexo-base`, recibi el error `ENOENT`. use `find` para localizar `package.json` y entendi por que debia ejecutar los comandos desde `nexo-taller`
Pendiente: Agregar el identifiacdor del commit de este paso

## Módulo 4 · Primer proyecto React y Vite

Archivo y símbolo:`labs/vite/src/App.tsx` usa `App` para cargar el catálogo y guardar el héroe seleccionado. `labs/vite/src/TarjetaHeroe.tsx` muestra cada héroe y llama a `onReclutar` cuando pulso el botón. Ambos usan el tipo `Heroe` de `packages/dominio/tipos.ts`.
Prueba o captura:El catálogo mostró 18 héroes. Al reclutar primero a Voltaria y después a Bruma, el nombre seleccionado cambió en pantalla. Ejecuté `npm run build`; TypeScript pasó sin errores y Vite generó el HTML, el CSS y el JavaScript en 1.43 s.
Qué aprendí:Cada tarjeta recibe su héroe por props. Dejé la selección en `App` porque el nombre elegido se muestra encima de todo el catálogo. El botón comunica la elección mediante `onReclutar`.
Pendiente:Registrar el identificador del commit.

## Módulo 3 · TypeScript profundizado

Archivo y símbolo: `packages/dominio/estado.ts` define `EstadoCarga<T>`, `esObjeto` y `esquemaCatalogo`. `App` los usa en `labs/vite/src/App.tsx` al cargar el catálogo.
Prueba o captura: `npm run typecheck` pasó. Probé `labs/vite/public/fixtures/catalogo-invalido.json` con el coste como texto y la interfaz mostró `heroes.0.coste` y el botón Reintentar. Al cambiar únicamente el coste al número 18, apareció la tarjeta y pude seleccionar al héroe.
Qué aprendí: TypeScript me obliga a comprobar que el estado es "listo" antes de leer los héroes. Zod comprueba los valores del JSON cuando llega la respuesta y detecta si el coste viene como texto.
Pendiente: Registrar el identificador del commit.

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo: `packages/dominio/filtrar.ts` exporta `filtrarHeroes`. En `labs/vite/src/App.tsx`, `onChange` actualiza la búsqueda y `heroesVisibles` determina qué tarjetas aparecen.
Prueba o captura: La plataforma aprobó los tres grupos de casos. En la app escribí `co` y el contador mostró 2 héroes: Cobalto y Eco.
Qué aprendí: El callback de `filter` recibe un héroe a la vez y puede leer `busqueda` porque está definida en la función exterior. Ese cierre léxico permite reutilizar el texto normalizado para comparar todos los nombres.
Pendiente: Registrar el identificador del commit.

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo: packages/dominio/resumir.ts, función resumirEquipo, integrada en App.tsx.
Prueba o captura: Las pruebas de la plataforma fueron aprobadas. Recluté cuatro héroes y obtuve 114 créditos, 261 de potencia y tres roles únicos.
Qué aprendí: Utilicé reduce para acumular valores, map para extraer roles, Set para eliminar duplicados, some para comprobar integrantes y Object.entries para recorrer las estadísticas de cada héroe.
Pendiente: Registrar el identificador del commit.

## Módulo 3 · Spread y rest

Archivo y símbolo: packages/dominio/reclutar.ts,
funciones reclutar y sumarCreditos, integradas en App.tsx.
Prueba o captura: Ejecuté node tests/e2e/reclutar.test.ts
y obtuve "Pruebas de inmutabilidad y suma superadas".
La suma de 20 + 30 + 40 devolvió 90.
Qué aprendí: Utilicé spread para agregar héroes sin
modificar el arreglo original y rest para recibir
una cantidad variable de costes. Utilicé Object.freeze
para detectar modificaciones accidentales.
Pendiente: Registrar el identificador del commit.

## Módulo 3 · JavaScript moderno

Archivo y símbolo: packages/dominio/etiqueta.ts,
función etiquetaMision, integrada en App.tsx mediante
mostrarMision.
Prueba o captura: La plataforma aprobó los tres casos.
Al pulsar Ver misión, la interfaz mostró
"Sin misión / 100 créditos".
Qué aprendí: Utilicé optional chaining para acceder a
propiedades opcionales, nullish coalescing para conservar
valores como 0 y cadenas vacías, destructuring para
extraer propiedades e importación dinámica para cargar
el módulo al pulsar el botón
Pendiente: Registrar el identificador del commit.

## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo: packages/dominio/cargar.ts,
función cargarJSON, integrada en App.tsx.
Prueba o captura: Ejecuté npm run typecheck sin errores.
Al pulsar repetidamente Recargar catálogo, comprobé
en Network peticiones con estado (canceled) y otras
con estado 200.
Qué aprendí: Utilicé async/await para consumir la API,
Promise.all para realizar operaciones concurrentes y
AbortController para cancelar peticiones pendientes.
Implementé el manejo de errores y el reintento.
Pendiente: Registrar el identificador del commit.

## Módulo 4 · Hooks desde cero

Archivo y símbolo: labs/vite/src/useCatalogo.ts,
EquipoContext.tsx, App.tsx y main.tsx.
Prueba o captura: Al ocultar el catálogo durante una
petición pendiente, comprobé en Network que la solicitud
aparecía como (canceled).
Qué aprendí: Utilicé useState para estados locales,
useEffect para cargar datos y limpiar peticiones,
useReducer para gestionar las acciones del equipo
y Context para compartir su estado. Creé el hook
useCatalogo para reutilizar la lógica de carga.
Pendiente: Registrar el identificador del commit.

## Módulo 5 · Gestión de estado global

Archivo y símbolo: packages/dominio/equipoReducer.ts,
labs/vite/src/EquipoContext.tsx y App.tsx.
Prueba o captura: Las pruebas de la plataforma fueron
aprobadas y npm run typecheck terminó sin errores.
El botón Vaciar equipo aparece deshabilitado cuando
el equipo está vacío.
Qué aprendí: Utilicé Context y useReducer para gestionar
el equipo globalmente mediante las acciones añadir,
retirar y vaciar. Almacené los identificadores y utilicé
map y find para recuperar los datos de cada héroe.
Pendiente: Comprobar la persistencia al guardar y
recargar cuando se integre la API v2.

## Módulo 5 · Formatos de intercambio

Archivo y símbolo: packages/dominio/filtros.ts,
función serializarFiltros, integrada en App.tsx.
Prueba o captura: Las pruebas de la plataforma fueron
aprobadas. Implementé un formulario de búsqueda por
nombre y rol con opciones para aplicar y limpiar filtros.
Qué aprendí: Utilicé JSON para recibir datos de la API
y Zod para validar su estructura. Utilicé URLSearchParams
para codificar filtros compartibles y FormData para
recoger los valores del formulario. Los parámetros de
la URL se reciben como texto y requieren validación.
Pendiente: Registrar el identificador del commit.

## Módulo 4 · Componentes UI modernos

Archivo y símbolo: labs/vite/src/EstadoCatalogo.tsx,
componente EstadoCatalogo integrado en App.tsx.
Prueba o captura: Visualicé los 18 héroes en formato
de lista y seleccioné a Raíz, actualizando su nombre
en la interfaz.
Qué aprendí: Utilicé renderizado condicional para
representar los estados de carga, error, vacío y lista.
Implementé props, callbacks y atributos de accesibilidad
como role="status" y role="alert".
Pendiente: Completar el sistema de diseño y verificar
la adaptación a diferentes tamaños de pantalla.

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo: package.json, eslint.config.js,
.prettierrc, .prettierignore y vitest.config.ts.
Prueba o captura: Ejecuté ESLint con cero errores y
cuatro advertencias. Prettier verificó correctamente
el formato. TypeScript terminó sin errores, Vitest
aprobó dos pruebas y Vite generó el build en 148 ms.
Qué aprendí: Configuré herramientas para detectar
errores, mantener un formato consistente, comprobar
tipos y automatizar pruebas antes de compilar.
Pendiente: Verificar alias, variables de ambiente
y documentar la revisión de un Pull Request.

## Módulo 3 · Testing frontend

**Requisito**
Comprobar las reglas del equipo y el comportamiento
de los componentes mediante pruebas automatizadas.

**Archivos**

- tests/equipo.contrato.ts
- tests/equipo.test.ts
- tests/unit/creditos.test.ts
- tests/EstadoCatalogo.test.tsx
  **Prueba realizada**
  Ejecuté npm test con Vitest.
  Resultado: 3 archivos aprobados y 13 pruebas exitosas.
  ![alt text](image.png)
  **Qué aprendí**
  Aprendí a comprobar las reglas del equipo, evitar duplicados,
  controlar el máximo de integrantes y verificar que el estado
  original no sea modificado. También utilicé React Testing
  Library para comprobar los estados de carga, error, catálogo
  vacío y selección de héroes.
  **Pendiente**
  Pruebas E2E de autenticación, creación de equipos,
  persistencia y autorización.

## Módulo 4 · Meta-frameworks

Archivo y símbolo:
- apps/web/components/EnlaceHeroe.tsx — rutaHeroe y EnlaceHeroe.
- apps/web/app/catalogo/page.tsx — Catalogo.
- apps/web/app/heroes/[id]/page.tsx — ExpedienteHeroe.
- apps/web/app/loading.tsx — Loading.
- apps/web/app/error.tsx — Error.
- apps/web/app/heroes/[id]/not-found.tsx — HeroeNoEncontrado.
Prueba o captura:
Ejecuté npm run build correctamente, sin errores de TypeScript.
Comprobé la navegación desde el catálogo hasta /heroes/1.
Qué aprendí:Aprendí a implementar rutas dinámicas, validar identificadores
y manejar páginas de error. Elegí Next.js frente a React con
Vite porque permite utilizar rutas mediante carpetas, layouts
compartidos y renderizado en servidor.

Pendiente: Comprobar la recarga directa y las rutas inválidas.
Integrar los datos reales de los héroes mediante la API v2
en los siguientes pasos.

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo:
- apps/web/lib/catalogoServidor.ts — cargarCatalogoServidor.
- apps/web/app/catalogo/page.tsx — Catalogo y ListaHeroes.
- apps/web/components/FiltrosCatalogo.tsx — FiltrosCatalogo.
- apps/web/components/TarjetaHeroe.tsx — TarjetaHeroe.
Prueba o captura: Ejecuté npm run build correctamente, sin errores de TypeScript.
La compilación identificó /catalogo como ruta dinámica (ƒ).
El catálogo muestra los 18 héroes con sus retratos y estadísticas.
Qué aprendí: Aprendí a combinar SSR, componentes de servidor (RSC)
y componentes cliente. Utilicé fetch con no-store para
consultar la API docente, Zod para validar los datos
y componentes cliente para gestionar filtros e interacciones.
Pendiente: Documentar la comprobación del HTML inicial, implementar
la página informativa SSG y completar el planificador CSR.

## Módulo 5 · Servicios web

Archivo y símbolo:
- apps/web/lib/servicios.ts — obtenerHeroes, obtenerHeroe y crearEquipo.
- apps/web/app/catalogo/page.tsx — ListaHeroes.
- apps/web/app/heroes/[id]/page.tsx — ExpedienteHeroe.
- apps/web/components/GuardarEquipo.tsx — GuardarEquipo.
Prueba o captura:
Aprobé las tres pruebas de la plataforma.
Ejecuté npm run build correctamente y comprobé
el expediente de Voltaria en /heroes/1, mostrando
su retrato, rol, coste y estadísticas.
Qué aprendí:
Aprendí a consumir servicios web mediante GET y POST,
enviar datos en formato JSON, utilizar autenticación
Bearer y controlar errores HTTP conservando los
mensajes proporcionados por la API.
Pendiente: Verificar localmente la paginación y comprobar el
guardado real de equipos cuando implemente la autenticación.

## Módulo 5 · REST API

Archivo y símbolo:
- apps/web/app/equipos/page.tsx
— Equipos y Gestion.
Prueba o captura:
Creé un equipo desde la sección Mis equipos, cerré sesión
y volví a ingresar. Comprobé que el equipo permanecía
guardado y se recuperaba correctamente desde la API.
Ejecuté npm run build sin errores.
Qué aprendí: Aprendí a consumir una API REST utilizando GET, POST,
PUT, PATCH y DELETE. También aprendí a enviar datos
en formato JSON, utilizar Bearer tokens y manejar
respuestas HTTP y errores del servidor.
Pendiente: Comprobar la edición y eliminación de equipos,
las asignaciones y los casos negativos de autorización.

## Módulo 5 · Autenticación y autorización

Archivo y símbolo:
- apps/web/lib/autenticacion.ts — registrarUsuario,
  iniciarSesion, obtenerUsuarioActual y cerrarSesion.
- apps/web/context/sesion.tsx — SesionProveedor y useSesion.
- apps/web/app/ingresar/page.tsx — Ingresar.
- apps/web/components/Cabecera.tsx — Cabecera.
Prueba o captura: Registré una cuenta de operador, inicié sesión y comprobé
que aparecía mi usuario en la cabecera. Accedí a Mis equipos,
guardé un equipo, cerré sesión y volví a ingresar.
También comprobé el error HTTP 400 al registrar
un alias con caracteres no permitidos.
Qué aprendí: Aprendí a implementar autenticación mediante tokens,
compartir la sesión utilizando Context y controlar
el acceso a funcionalidades según el rol del usuario.
Comprendí la diferencia entre autenticación y autorización
y la importancia de mantener el token en memoria.
Pendiente: Comprobar la revocación del token después del logout,
el error 403 y los permisos de la cuenta coordinadora.

## Módulo 5 · Formularios complejos

Archivo y símbolo: validar el nombre y los integrantes, y guardar el equipo con una sesión activa.
- Archivo y símbolo: `apps/web/lib/formulario.ts` — `equipoSchema`, `leerFormulario`; `apps/web/components/GuardarEquipo.tsx` — `GuardarEquipo`.
Prueba o captura: en `/formacion/1`, probé un nombre de menos de 3 caracteres y apareció el error. Luego inicié sesión, completé el formulario y guardé el equipo. `npm run build` terminó correctamente.
Qué aprendí: Zod valida los datos antes de enviarlos y muestra errores junto al campo correspondiente.
Pendiente: Commit de los avances

## Módulo 5 · APIs type-safe
Archivo y símbolo: `apps/web/lib/respuestaEquipo.ts` — `esEquipo`, `interpretarEquipo`; `apps/web/lib/operaciones.ts` — `crearEquipo`.
Prueba o captura: guardar el resultado de «Comprobar mi código» con las pruebas de respuestas válidas e inválidas. En VS Code, `npm run build` terminó correctamente y TypeScript no reportó errores. Guarda las capturas en `docs/evidencias/`.
Qué aprendí:el JSON de la API se debe validar antes de tratarlo como un `Equipo`. Si no cumple el formato, `interpretarEquipo` devuelve «Respuesta inválida».
Pendiente: Commit

## Módulo 5 · GraphQL
Requisito: consultar una misión mediante GraphQL y asignar un equipo usando la sesión.
Archivo y símbolo: `apps/web/lib/consultas.ts` — `consultarMision`, `asignarEquipo`; `apps/web/components/DetalleMision.tsx` — `DetalleMision`; `apps/web/app/equipos/page.tsx` — formulario de asignación.
Prueba o captura:  el detalle muestra «Apagón en el puerto», el lugar, presupuesto, potencia, roles y héroes compatibles. Después de asignar, aparece «Equipo alfa · Misión 1» en la lista. ![alt text](image-1.png) ![alt text](image-2.png)
Qué aprendí: las consultas GraphQL leen datos y las mutaciones los modifican. La mutación envía el token y sus errores deben mostrarse en la interfaz.
Pendiente: Commits

## Módulo 4 · Reactividad y signals
Requisito: calcular presupuesto y potencia derivados, permitir reclutar y retirar héroes, y comparar Signals con React Context.
Archivo y símbolo: `labs/signals/src/presupuesto.ts` — `crearPresupuesto`; `labs/signals/src/App.tsx` — comparación entre Signals y React Context.
Prueba o captura: `docs/evidencias/paso-23-signals.png`. La captura muestra ambos paneles con 31 créditos disponibles y potencia 147. `npm run build` en `labs/signals` terminó correctamente. ![alt text](image-3.png)
Qué aprendí: `computed` recalcula el saldo y la potencia a partir de señales. React Context también actualiza los valores, y el Profiler permite observar las actualizaciones de los componentes.
Pendiente: Commit

## Módulo 6 · WebAssembly
Requisito: calcular potencia con WASM y JavaScript, comprobar que los resultados coincidan y tener un respaldo si falla la carga.
Archivo y símbolo: `wasm/potencia.wat` — función exportada `media`; `labs/vite/src/potencia.ts` — `calcularPotencia`, `cargarMotor`; `labs/vite/src/PotenciaEquipo.tsx` — comparación y respaldo.
Prueba o captura: `docs/evidencias/paso-24-wasm.png`. WASM cargó en 4 ms. En 10.000 cálculos, JavaScript tardó 1,4 ms y WASM 5,4 ms. WASM con carga tardó 9,4 ms. Ambos resultados coincidieron. También comprobé el respaldo con el botón «Simular fallo».
Qué aprendí: los resultados de WASM y JavaScript coinc iden, pero en esta medición JavaScript fue más rápido. El tiempo de carga también afecta la comparación. ![alt text](image-4.png) ![alt text](image-5.png)
Pendiente: commit

## Módulo 6 · Performance web

Archivo y símbolo: apps/web/lib/cacheCatalogo.ts · crearCacheCatalogo.
Prueba o captura: npx vitest run pasó 21 de 21 pruebas, incluidas las 4 de tests/cacheCatalogo.test.ts. npm run typecheck terminó sin errores. Inicié Next.js con npx next dev y /catalogo respondió 200.
Qué aprendí: La caché reutiliza una carga pendiente o exitosa. Al invalidarla, la siguiente consulta vuelve a cargar el catálogo. Las peticiones de un componente de servidor no aparecen como llamadas directas a la API en el Network del navegador.
Pendiente: Probar el botón Actualizar, registrar cuántas peticiones y cuánto tarda antes y después, y medir Lighthouse tres veces en las mismas condiciones.

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo: packages/dominio/normalizarIds.ts · normalizarIds.
Prueba o captura: Ejecuté npx vitest run desde nexo-taller. Pasaron 21 de 21 pruebas. Las dos de normalizarIds comprobaron que devuelve [] para entradas que no son arreglos y que conserva los enteros positivos únicos en su orden original. npm run typecheck terminó sin errores.
Qué aprendí: Convertir con Number cambia el significado de la entrada. Por ejemplo, true se convierte en 1 y podría seleccionar un héroe que nadie eligió. Por eso valido cada ID antes de añadirlo al Set.
Pendiente: Commit

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo: .github/workflows/ci.yml · job verificar.

Prueba o captura: Ejecuciones de GitHub Actions para la rama paso-27-ci. Se observó un resultado rojo durante la instalación o el lint. La ejecución no llegó a completar el pipeline.

Qué aprendí: El workflow ejecuta los pasos en orden y se detiene cuando uno falla. Cada proyecto necesita sus dependencias instaladas y su configuración de lint compatible con la estructura del repositorio.

Pendiente: Corregir el workflow, guardar el enlace de una ejecución verde y comprobar que una prueba fallida detenga la compilación. La ejecución roja que tengo no demuestra todavía que falló una prueba.

## Módulo 6 · Despliegue en producción

Archivo y símbolo: scripts/comprobarPublicacion.ts · función comprobarPublicacion.

Prueba o captura: En el despliegue Preview de Vercel, el script devolvió { lista: true, frontend: 200, api: 200 }. También cargaron /heroes/1 y la pantalla de Mis equipos.

Qué aprendí: Puedo revisar el estado del frontend publicado y el de salud de la API de forma independiente. La función conserva ambos resultados y marca lista como true cuando ambos responden 200.

Pendiente: Promover la versión a producción, registrar su URL de producción y completar la prueba de humo y el ensayo de rollback. La URL probada hasta ahora es de Preview.

## Módulo 6 · Profesionalización frontend

- Archivo y símbolo: packages/dominio/revisarEntrega.ts · revisarEntrega.
- Prueba o captura: Captura de la comprobación aprobada. El verificador revisó pasos ausentes, campos vacíos, duplicados y que los pasos 1–29 completos devuelvan lista: true.
- Qué aprendí: Una evidencia cuenta si hay exactamente una para ese paso y sus campos ruta, simbolo y prueba tienen texto después de recortar espacios.
- Pendiente: Completar docs/evidencias.md con las 29 evidencias reales, ejecutar el README desde cero, registrar feedback y una mejora, y preparar la defensa de cinco minutos.

## Paso 30
- Archivo y símbolo: packages/estilos/primitivos.css · :root.
- Prueba o captura: La plataforma aprobó los 20 tokens. Inspeccioné un botón de la referencia y su color coincide con --nexo-lima-300, #c9ee85.
- Qué aprendí: Los tokens primitivos guardan valores como colores y familias tipográficas. Los componentes usarán los nombres semánticos del paso 31.

- ## Paso 31 — Tokens semánticos y tema de formación
  - Archivo y símbolos: `packages/estilos/semanticos.css` — `:root`, `.tema-formacion`.
  - Prueba: código aprobado por el comprobador del paso 31.
  - Aprendizaje: los tokens semánticos apuntan a los colores primitivos. Así, `.tema-formacion` cambia el acento, el hover y el foco a dorado sin duplicar estilos.
  - Pendiente: integrar estos tokens en los componentes de la aplicación.

  - ## Paso 32 — Escalas de texto, espacio y movimiento
  - Archivo y símbolos: `packages/estilos/escalas.css` — `:root`.
  - Prueba: código aprobado por el comprobador del paso 32.
  - Aprendizaje: los tamaños y espacios usan `rem`, los títulos usan `clamp()` y el resto de medidas se centraliza en tokens.
  - Pendiente: comprobar en el paso 33 que texto y espacios escalan con el tamaño base de 20px.


  - ## Paso 33 — Estilos base globales
  - Archivos y símbolos: `packages/estilos/base.css` — `body`, títulos, `:focus-visible`, `.kicker`, `.boton-primario`, `.superficie` y movimiento reducido.
  - Prueba: código aprobado por el comprobador del paso 33.
  - Aprendizaje: los estilos base usan los tokens del sistema para mantener una apariencia coherente y permitir el tema de formación.
  - Pendiente: integrar los cuatro archivos CSS en Vite y comprobar la aplicación con `npm run dev`.


- ## Paso 34 — Contraste comprobable de la paleta
  - Archivos y símbolos: `packages/estilos/contraste.ts` — `luminancia`, `contraste`, `cumpleAA`; `tests/contraste.test.ts`.
  - Prueba: `npx vitest run tests/contraste.test.ts` — 6 pruebas aprobadas.
  - Aprendizaje: la fórmula WCAG convierte los canales de color a luminancia lineal y calcula su razón de contraste.
  - Decisión de diseño: el borde `#304243` sobre el fondo `#0c181a` tiene contraste 1.71; los campos usan `--color-borde-fuerte` para distinguirse mejor.


  ## Paso 35 — Tokens en la app Next.js
  - Archivo y símbolos: `apps/web/app/globals.css`; `apps/web/app/layout.tsx` — imports del sistema de estilos y variables de DM Sans y Space Grotesk.
  - Prueba: `cd apps/web && npm run build` — compilación y TypeScript completados sin errores. Revisión visual de la página principal en `http://localhost:3000/`.
  - Qué aprendí: Next.js puede compartir los tokens de `packages/estilos` con Vite, y `next/font` proporciona las variables tipográficas.
  - Pendiente: revisar una página de formación y confirmar el acento dorado. 

   ## Paso 36 — Componentes que solo usan tokens
  - Archivos: `TarjetaHeroe.tsx`, `TarjetaHeroe.module.css`, `Acceso.module.css`, `Catalogo.module.css` y `PanelEquipo.module.css`, en `apps/web/components`.
  - Prueba: el comprobador aprobó `TarjetaHeroe.module.css`. La búsqueda en los módulos CSS devolvió «Sin colores escritos a mano».
  - Aprendizaje: la tarjeta usa `--color-acento` para el borde seleccionado y hereda el dorado dentro de `.tema-formacion`.
  - Pendiente: adjuntar la captura comparativa y registrar el resultado de `npm run build`.