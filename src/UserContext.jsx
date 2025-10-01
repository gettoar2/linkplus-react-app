import { UserContext } from "./context/UserContext";
import { useUserFetch } from "./hooks/useUserFetch";

export function UserProvider({ children }) {
  const { users, loading, error, setUsers } = useUserFetch();

  const addUser = (user) => {
    setUsers((prev) => [{ ...user, id: Date.now() }, ...prev]);
  };
  return (
    <UserContext.Provider value={{ users, loading, error, setUsers, addUser }}>
      {children}
    </UserContext.Provider>
  );
}
