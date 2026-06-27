import axios from "axios";
import Cookie from "js-cookie";

async function whoami(Type: "role" | "user_Info") {
  const token = localStorage.getItem("token") || Cookie.get("token");

  if (!token) {
    switch (Type) {
      case "role":
        return "ghost";
      case "user_Info":
        return null;
    }
  }

  const config = {
    method: "GET",
    maxBodyLength: Infinity,
    url: "http://192.168.1.87:1387/auth/whoami",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer${token}`,
    },
  };

  try {
    const response = await axios.request(config);
    let role: number;
    let admin: number;

    switch (Type) {
      case "role":
        role = response.data.data.user.role;
        admin = response.data.data.user.admin;
        if (role > 1) {
          if (admin === 1) {
            return "admin";
          } else if (admin === 2) {
            return "moderator";
          } else if (admin >= 3) {
            return "owner";
          }
        } else if (role === 1) {
          return "user";
        }
        return "ghost";
      case "user_Info":
        return response.data.data.user || null; // Ensure a return value of null if user is not found
    }
  } catch (error) {
    console.log(error);
    switch (Type) {
      case "role":
        return "ghost";
      case "user_Info":
        return null;
    }
  }
}

export default whoami;
