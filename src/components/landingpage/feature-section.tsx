"use client";

import { features } from "@/constants";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const FeatureSection = () => {
  const staggedContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeup = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  return (
    <section id="feature" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Everything you need to know 
            <span className="ml-2 bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              scale your business
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Powerfull features designed specifically for freelancers who want to
            work smarter, not harder.
          </p>
        </motion.div>
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggedContainer}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true }}
        >
          {features.map((item, index) => (
            <motion.div key={index} variants={fadeup} className="group">
              <Card className="bg-zinc-900 border-gray-800 hover:border-orange-500 border transition-all duration-300 h-full">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors mx-auto">
                    <div className="text-orange-500">{item.icon}</div>
                  </div>
                  <CardTitle className="text-xl font-semibold text-white">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-400 text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSection;
