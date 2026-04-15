import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  
  const [cart, setCart] = useState([]);

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, cart, setCart }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}