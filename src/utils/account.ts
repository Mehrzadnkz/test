import { useEffect, useState } from "react";
import whoami from "./api";
import type { UserRole } from "./types";

export function useCheckToken(): UserRole {
  const [login, setLogin] = useState<UserRole>("ghost");

  useEffect(() => {
    async function fetchUserData() {
      const userRole = await whoami("role");
      setLogin(userRole as UserRole);
    }

    fetchUserData();
  }, []);

  return login;
}
