import Link from "next/link";
import React from "react";
import { buttonVariants } from "../ui/button";
import { ThemeToggleButton } from "../button/ThemeToggleButton";

const Navbar = () => {
  return (
    <nav className="mb-10 flex items-center justify-between">
      <div className=" items-center flex gap-8">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next.js <span className="text-blue-300">Pro</span>
          </h1>
        </Link>
        <Link href="/" className={buttonVariants({ variant: "link" })}>
          Home
        </Link>
        <Link href="/blog" className={buttonVariants({ variant: "link" })}>
          Blog
        </Link>
        <Link href="/create" className={buttonVariants({ variant: "link" })}>
          Create
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <Link href="/auth/sign-up" className={buttonVariants()}>
          Sign up
        </Link>
        <Link
          href="/auth/logout"
          className={buttonVariants({ variant: "outline" })}
        >
          Log out
        </Link>
        <ThemeToggleButton />
      </div>
    </nav>
  );
};

export default Navbar;
