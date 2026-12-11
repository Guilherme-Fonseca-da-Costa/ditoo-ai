import { useEffect, useState } from "react";
import { api } from "../services/api";

interface CurrentUser {
  email: string;
  username: string;
  role: string;
}

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const refresh = () => api.getMe().then((me) => {
      if (active) { setUser(me); setLoading(false); }
    });
    void refresh();
    const update = (event: Event) => {
      if (active) setUser((event as CustomEvent<CurrentUser>).detail);
    };
    window.addEventListener("ditoo-user-updated", update);
    return () => {
      active = false;
      window.removeEventListener("ditoo-user-updated", update);
    };
  }, []);

  return { user, loading };
}