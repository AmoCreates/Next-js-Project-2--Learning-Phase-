"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import default_avatar from "../../assets/default_avatar.webp";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { userDataContext } from "@/context/UserContext";

const Page = () => {
  const data = useContext(userDataContext)
  const router = useRouter();
  const [name, setName] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [inputImage, setinputImage] = useState<File>();
  const [loading , setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    if (inputImage) {
      formData.append("image", inputImage);
    }
    try {
      const result = await axios.put('/api/edit', formData);
      setLoading(false);
      if(result.status === 200) {
        router.push('/');
        alert("Profile updated successfully, redirecting to home page...")
      }
    } catch (error) {
      setLoading(false);
      return error;
    }
  }

  const handleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    setinputImage(file);
    setProfileImage(URL.createObjectURL(file));
  }

  useEffect(() => {
    if (data) {
      setName(data?.user?.name ?? "");
      setProfileImage(data?.user?.image || "");
    }
  }, [data]);
  return (
    <div className="relative bg-black h-screen text-white flex justify-center items-center">
      <button
        className="absolute top-5 left-5 text-2xl underline"
        onClick={() => router.push("/")}
      >
        👈🏻
      </button>
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center border-2 w-[500px] p-7 rounded-2xl">
        <h1 className="text-4xl font-semibold ">Edit Profile</h1>
        <div className="relative h-[150px] w-[150px] border-2 cursor-pointer rounded-full m-3">
          <Image
            src={profileImage || default_avatar}
            alt="profile"
            width={150}
            height={150}
            className="h-full w-full rounded-full overflow-hidden object-center object-cover"
          />
          <div className="absolute bottom-0 right-0">
            <label
              id="upload"
              htmlFor="fileupload"
              className="text-4xl cursor-pointer"
            >
              📷
            </label>
            <input
              type="file"
              id="fileupload"
              className="hidden"
              accept="image/*"
              onChange={handleImgChange}
            />
          </div>
        </div>
        <label className="block w-full text-xl text-left">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="border-b border-white/30 w-full outline-none py-2 focus:border-white"
        />
        <button
          type="submit"
          className={`mt-6 bg-white w-full rounded-[10px] ${loading && 'opacity-50'} text-black font-semibold p-1.5`}
          disabled={loading}
        >
          {loading ? 'Changing...' : 'Save'}
          
        </button>
      </form>
    </div>
  );
};

export default Page;
