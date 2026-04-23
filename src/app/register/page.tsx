"use client";
import React, { useState } from "react";
import Image from "next/image";
import googleLogo from "../../assets/google-logo.webp";
import axios from "axios";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const Signup = () => {
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignup(formData: FormData) {
    setLoading(true);
    setErr("");
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      setLoading(false);
      setErr("All fields are required");
      return;
    }

    try {
      const response = await axios.post("/api/auth/signup", {
        name,
        email,
        password,
      });
      setLoading(false);
      setErr("");
      if (response.status === 201) {
        router.push("/login");
      }
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred";
      setLoading(false);
      setErr(`Signup failed: ${message}`);
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await handleSignup(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-[#101828] w-96 p-6 border-2 shadow-lg rounded-xl border-white text-white">
        <form onSubmit={handleSubmit}>
          <h1 className="text-2xl font-semibold text-center mb-6">Signup</h1>
          {err && <p className="text-red-500 text-center -mt-3">*{err}</p>}
          <div className="mb-4">
            <label className="block mb-1 font-medium">Name</label>
            <input
              name="name"
              type="text"
              placeholder="john doe"
              className="w-full border-b border-white py-2 px-1 bg-[#101828] outline-none placeholder-gray-400"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@company.com"
              className="w-full border-b border-white py-2 px-1 bg-[#101828] outline-none placeholder-gray-400"
            />
          </div>
          <div className="mb-6">
            <label className="block mb-1 font-medium">Password</label>
            <input
              name="password"
              type="password"
              placeholder="password"
              className="w-full border-b border-white py-2 px-1 bg-[#101828] outline-none placeholder-gray-400"
            />
          </div>

          <p className="text-center">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-400 hover:underline cursor-pointer"
            >
              Login
            </Link>
          </p>
          <button
            type="submit"
            className={`mt-5 w-full rounded-[10px] text-black font-semibold p-1.5 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-white active:bg-gray-200"
            }`}
            disabled={loading}
          >
            {loading ? "Loading..." : "Sign up"}
          </button>
          <div className="flex items-center justify-center mt-3 gap-2">
            <hr className="flex-grow border-gray-500" />
            <p className="text-zinc-400 text-sm">OR</p>
            <hr className="flex-grow border-gray-500" />
          </div>
        </form>
        <button
          className={`mt-3 w-full flex items-center justify-center rounded-[10px] text-black font-semibold p-1.5 gap-2 ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-white active:bg-gray-200"
          }`}
          disabled={loading}
          onClick={async () => {
            await signIn("google", { callbackUrl: "/" });
          }}
        >
          {loading ? (
            "Loading..."
          ) : (
            <>
              <Image
                src={googleLogo}
                alt="google"
                width={25}
                className="rounded-lg"
              />
              <p>Sign up with Google</p>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Signup;
