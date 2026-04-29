import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex justify-center items-center ">
      <div className="absolute top-5  left-5">
        <Link
          href="/"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          <ArrowLeft />
          <span>Go back</span>
        </Link>
      </div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
};

export default AuthLayout;
