"use client";

import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { ArrowRight, CheckCircle, Play } from "lucide-react";
import { HeroDashboard } from "./hero-dashboard-svg";

const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Gradient  */}

      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent" />

      {/* Animated Background Element  */}
      <motion.div className="absolute inset-0 opacity-20" style={{ y }}>
        <svg className="w-full h-full" viewBox="0 0 1000 1000" fill="none">
          <motion.path
            d={"M100,200 Q300,100 500,200 T900,200"}
            stroke={"#f97316"}
            strokeWidth={"2"}
            fill={"none"}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />

          <motion.circle
            cx={"200"}
            cy={"300"}
            r="3"
            fill={"#f97316"}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          />

          <motion.circle
            cx={"800"}
            cy={"400"}
            r="3"
            fill={"#f97316"}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          className="space-y-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="space-y-4">
            <motion.h1
              className="text-5xl sm:text-6xl lg:7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Freelance{" "}
              <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text bg-transparent">
                Smarter
              </span>
            </motion.h1>
            <motion.p
              className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              The all-in-one CRM that automate your client relationship,
              streamline paymant, and grows your freelance business on autopilot
            </motion.p>
          </div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              size={"lg"}
              className="bg-gradient-to-r from-orange-500 to-orange-700 text-white hover:from-orange-500 hover:to-orange-700 px-8 py-4 text-lg font-semibold group transition-all duration-300 hover:shadow-lg hover:shadow-orange-500"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant={"outline"}
              size={"lg"}
              className="border-gray-700 text-white hover:bg-gray-800 px-8 py-4 text-lg bg-transparent"
            >
              Watch Demo
              <Play className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>

          <motion.div
            className="flex items-center gap-6 text-sm text-gray-400 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <div className="flex items-center gap-x-2">
              <CheckCircle className="size-5 text-orange-500" />
              <span>14-days free trial</span>
            </div>
            <div className="flex items-center gap-x-2">
              <CheckCircle className="size-5 text-orange-500" />
              <span>No credit card requried.</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mt-16 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
        >
          <motion.div
            className="relative z-10"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <HeroDashboard />
          </motion.div>
          {/* Floating Notification */}

          <motion.div
            className="absolute -top-4 -right-4 bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg"
            animate={{
              y: [0, -5, 0],
              rotate: [0, 2, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            +$2,500 received
          </motion.div>

          <motion.div
            className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg"
            animate={{
              y: [0, 5, 0],
              rotate: [0, -2, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            3 new clients
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
