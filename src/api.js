const API_URL = process.env.REACT_APP_API_URL; // ganti sesuai backend kamu

export async function registerUser(email, password, role, fullName) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, password, role }),
  });
  return res.json();
}

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data = await response.json();

    return {
      status: response.status,
      data: data,
    };
  } catch (error) {
    return {
      status: 500,
      data: { message: "Cannot connect to the server." },
    };
  }
};
