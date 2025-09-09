"use client";

import { motion } from "framer-motion";

import React, { useState } from "react";
import Logo from "./logo";
import { navItems } from "@/constants";
import Link from "next/link";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md borber-b border-gray-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-x-4 justify-between h-16">
          {/* Logo */}
          <Logo />
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Desktop CTA */}

          <motion.div className="hidden lg:flex items-center gap-x-4">
            {/* <Link href={"/freelancer/dashboard"}>
             <Button 
             variant={"ghost"}
             className="bg-white text-black hover:bg-white cursor-pointer"
             >
                Dashboard
             </Button>
            </Link> */}

            <Link href={"/auth"}>
              <Button
                variant={"ghost"}
                className={cn(
                  "hover:bg-amber-500 hover:text-white text-amber-500 bg-zinc-900 transition-colors duration-300"
                )}
              >
                Signin
              </Button>
            </Link>

            <Button className="bg-orange-500 text-white hover:bg-orange-500 hover:text-white">
              Start Free Trial
            </Button>
          </motion.div>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden py-4 border-t border-gray-800"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col space-y-5">
              {navItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="text-gray-300 hover:text-amber-500 transition-colors duration-300"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                >
                  {item.name}
                </motion.a>
              ))}
              <div className="flex flex-col gap-y-2 px-4 pt-4">
                <Link href={"/auth"}>
                  <Button
                    variant={"ghost"}
                    className={cn(
                      "w-full hover:bg-amber-500 hover:text-white text-amber-500 bg-zinc-900 transition-colors duration-300"
                    )}
                  >
                    Signin
                  </Button>
                </Link>

                <Button className="bg-orange-500 text-white hover:bg-orange-500 hover:text-white">
                  Start Free Trial
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
