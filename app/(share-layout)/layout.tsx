import Navbar from "@/components/web/Navbar";
import React from "react";

const ShareLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  );
};

export default ShareLayout;
