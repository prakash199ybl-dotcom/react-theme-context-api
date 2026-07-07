import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Prakash Tiwari",
    email: "Teen hai konsi chahiye",
    age:"Nahi Batana",
    city: "Indore",
    role: "Software Enggineer",
    bio: "React sikhne wala developer",
  });

  const updateUser = (newData) => {
    setUser((prev) => ({ ...prev, ...newData }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}