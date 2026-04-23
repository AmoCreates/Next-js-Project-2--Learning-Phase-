"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";

type userContextType = {
  user: currentUserType | undefined | null;
  setUser: (user: currentUserType) => void;
};

type currentUserType = {
  name: string;
  email: string;
  image?: string;
  id: string;
};

export const userDataContext = React.createContext<userContextType | undefined>(
  undefined,
);

const UserContext = ({ children }: { children: React.ReactNode }) => {
  const [currrentUser, setCurrentUser] = useState<currentUserType | null>();
  const session = useSession();

  const data = {
    user: currrentUser,
    setUser: setCurrentUser,
  };

  useEffect(() => {
    async function getUser() {
      try {
        const user = await axios.get("/api/user");
        setCurrentUser(user.data);
      } catch (error) {
        return error;
      }
    }

    getUser();
  }, [session]);
  return (
    <div>
      <userDataContext.Provider value={data}>
        {children}
      </userDataContext.Provider>
    </div>
  );
};

export default UserContext;
