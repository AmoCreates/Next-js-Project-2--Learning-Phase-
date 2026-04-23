"use client";
import { userDataContext } from "@/context/UserContext";
import { signOut} from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import default_avatar from "../assets/default_avatar.webp";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const data = useContext(userDataContext)
  const router = useRouter();

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return error;
    }
  };
  return (
    <div className="h-screen flex text-white items-center justify-center bg-black">
      <div className="relative border-2 flex flex-col items-center justify-center w-96  gap-4 border-white rounded-xl px-6 py-8 shadow-lg text-white shadow-white/50 hover:shadow-blue-900 transition-shadow duration-1000 ease-in-out">
        {data ? (
          <>
            <button className="absolute top-5 right-5 text-xl" onClick={() => router.push('/edit')}>✏️</button>
            <div className="relative h-[250px] w-[250px] border-2 cursor-pointer rounded-full m-3">
              
            <Image
              src={data?.user?.image || default_avatar}
              alt="profile"
              width={250}
              height={250}
              className="h-full w-full rounded-full overflow-hidden object-center object-cover"
            />
            </div>

            <h2 className="font-semibold text-xl mt-2">
              Welcome, {data?.user?.name}
            </h2>
            <button className={`bg-white w-full rounded-[10px] text-black font-semibold p-1.5 ${loading ? "cursor-not-allowed opacity-50" : ""}`}
              disabled={loading}
              onClick={handleSignOut}
            >
              {loading ? "Signing Out..." : "Sign Out"}
            </button>
          </>
        ) : (
          <>
            <h1 className="text-2xl">Loading...</h1>
          </>
        )}
      </div>
    </div>
  );
}
