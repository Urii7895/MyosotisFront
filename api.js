export const API_URL = "http://192.168.1.146:3000";

export async function apiPost(endpoint, data) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function registerUser(data) {
  try {
    const response = await fetch(`${API_URL}/api/usuario/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return await response.json();  // <-- ESTO SOLUCIONA EL ERROR
  } catch (err) {
    return { error: "No se pudo conectar al servidor" };
  }}


  export async function loginUser(data) {
  try {
    const response = await fetch(`${API_URL}/api/usuario/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    return {
      ok: response.ok,
      ...result,
    };
  } catch (error) {
    console.log("❌ Error en loginUser:", error);
    return { ok: false, msg: "No se pudo conectar al servidor" };
  }}


export async function forgetPass(correo) {
  try {
    const response = await fetch(`${API_URL}/api/usuario/forgetPass`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo }), // ✅ Asegúrate de enviarlo como objeto con la propiedad "correo"
    });

    const result = await response.json();
    return { ok: response.ok, ...result };
  } catch (error) {
    console.log("❌ Error en forgetPass:", error);
    return { ok: false, msg: "No se pudo conectar al servidor" };
  }
}



export async function resetPassword(token, newPassword) {
  try {
    const response = await fetch(`${API_URL}/api/usuario/resetPassword`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword }),
    });

    const result = await response.json();

    return {
      ok: response.ok,
      ...result,
    };
  } catch (error) {
    console.log("❌ Error en resetPassword:", error);
    return { ok: false, msg: "No se pudo conectar al servidor" };
  }
}

