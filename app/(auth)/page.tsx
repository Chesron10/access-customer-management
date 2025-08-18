"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { use } from "react";

const Home = () => {
  const router = useRouter();

  return (
    <main className="w-full h-screen bg-[url(/images/bg.svg)] bg-cover flex items-center justify-center">
      <div className="h-[70%] w-[25%] flex flex-col items-center p-16 bg-white">
        <h1 className="font-bold text-4xl text-secondary-500">Sign In</h1>
        <p className="mt-3 text-sm">Enter credentials to continue</p>
        <div className="w-full mt-16">
          <span className="bg-white absolute text-sm text-[#6c6969] px-1 mt-[-5] ml-5">
            Full Name<span className="text-secondary-500">*</span>
          </span>
          <input
            type="text"
            className="border rounded-xl caret-gray-400 text-sm focus:border-secondary-500 border-[#6c6969] p-3 outline-none mt-1 w-full"
          />
        </div>
        <div className="w-full mt-8">
          <span className="bg-white absolute text-sm text-[#6c6969] px-1 mt-[-5] ml-5">
            Phone Number<span className="text-secondary-500">*</span>
          </span>
          <input
            type="text"
            className="border rounded-xl text-sm caret-gray-400 focus:border-secondary-500 border-[#6c6969] p-3 outline-none mt-1 w-full"
          />
        </div>
        <div className="w-full mt-8">
          <span className="bg-white absolute text-sm text-[#6c6969] px-1 mt-[-5] ml-5">
            Token<span className="text-secondary-500">*</span>
          </span>
          <input
            type="text"
            className="border rounded-xl caret-gray-400 focus:border-secondary-500 border-[#6c6969] p-3 outline-none mt-1 w-full"
          />
        </div>
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full p-3 bg-secondary-500 rounded-xl text-base hover:bg-secondary-400 text-white font-semibold mt-24"
        >
          Sign In
        </button>
      </div>
    </main>
  );
};

export default Home;
