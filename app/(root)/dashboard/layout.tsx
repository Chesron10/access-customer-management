import NavBar from "@/components/NavBar";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="w-full min-h-screen flex flex-row">
      <NavBar />
      {children}
    </main>
  );
};

export default Layout;
