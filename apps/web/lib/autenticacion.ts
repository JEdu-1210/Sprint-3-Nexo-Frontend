const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

export type Credenciales = {
  usuario: string;
  clave: string;
};

export type Usuario = {
  id: number;
  usuario: string;
  rol: "operador" | "coordinador";
};

export type Sesion = {
  token: string;
  expiraEn: string;
  usuario: Usuario;
};

function esUsuario(x: unknown): x is Usuario {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    typeof x.id === "number" &&
    "usuario" in x &&
    typeof x.usuario === "string" &&
    "rol" in x &&
    (x.rol === "operador" || x.rol === "coordinador")
  );
}

async function solicitar(ruta: string, opciones: RequestInit) {
  const respuesta = await fetch(API + "/auth/" + ruta, opciones);

  if (respuesta.status === 204) {
    return;
  }

  let datos;

  try {
    datos = await respuesta.json();
  } catch {
    if (respuesta.ok) {
      throw new Error("Respuesta inválida");
    }
  }

  if (!respuesta.ok) {
    const mensaje =
      datos?.error?.mensaje ??
      datos?.mensaje ??
      datos?.message ??
      `Error HTTP ${respuesta.status}`;

    throw Object.assign(new Error(mensaje), {
      status: respuesta.status,
    });
  }

  return datos;
}

async function acceder(
  ruta: string,
  datos: Credenciales
): Promise<Sesion> {
  const sesion = await solicitar(ruta, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario: datos.usuario,
      clave: datos.clave,
    }),
  });

  if (
    typeof sesion?.token !== "string" ||
    !sesion.token ||
    typeof sesion.expiraEn !== "string" ||
    !esUsuario(sesion.usuario)
  ) {
    throw new Error("Respuesta inválida");
  }

  return sesion;
}

export async function registrarUsuario(
  datos: Credenciales
): Promise<Sesion> {
  return acceder("registro", datos);
}

export async function iniciarSesion(
  datos: Credenciales
): Promise<Sesion> {
  return acceder("login", datos);
}

export async function obtenerUsuarioActual(
  token: string
): Promise<Usuario> {
  const usuario = await solicitar("me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!esUsuario(usuario)) {
    throw new Error("Respuesta inválida");
  }

  return usuario;
}

export async function cerrarSesion(
  token: string
): Promise<void> {
  await solicitar("logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}