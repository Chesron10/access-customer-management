"use client";
import { NavLinks } from "@/utils/NavLinks";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <div className="w-80 h-screen font-bold bg-primary-700 py-3 px-5  ">
      <div className="flex flex-row w-full items-center justify-between">
        <div className="flex space-x-2 items-center flex-row ">
          <Image src={"/icons/logo.svg"} alt="Logo" width={50} height={50} />
          <span className="text-white text-3xl mb-[6px] font-bold">access</span>
        </div>
        <button onClick={() => {}} className="mt-[2px] mr-2 cursor-pointer">
          <Image
            src={"/icons/hamburger.svg"}
            alt="hamburger"
            width={23}
            height={23}
          />
        </button>
      </div>
      <div className="mt-10">
        <ul>
          {NavLinks.map((link) => (
            <Link href={link.path} key={link.title}>
              <li className="flex items-center space-x-3 p-3 hover:bg-primary-600 rounded-md cursor-pointer">
                <Image
                  src={link.icon}
                  alt={link.title}
                  width={24}
                  height={24}
                  color="white"
                />
                <span className="text-white font-normal text-sm">
                  {link.title}
                </span>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
