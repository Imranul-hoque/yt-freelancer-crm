"use client";

import { motion } from "framer-motion";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const EmailCTA = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to
            <span className="ml-2 bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              get started
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join over 10,000 freelancers who&apos;ve already transfered their
            business
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-zinc-900 border-gray-700 text-white placeholder-gray-400 focus:border-orange-500"
            />
            <Button
              size={"lg"}
              className="bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-500 hover:to-orange-700 text-white px-8 whitespace-nowrap"
            >
              Start Free Trial
            </Button>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            No spam, unsubscribe any time
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EmailCTA;
