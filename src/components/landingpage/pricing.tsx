"use client";

import { pricingPlans } from "@/constants";
import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const Pricing = () => {
  const staggedContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Simple
            <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Choose the plan that fits your business. Upgrade or downgrade
            anytime
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggedContainer}
          initial={"initial"}
          whileInView={"animate"}
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div key={index} variants={fadeInUp} className="relative">
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-orange-500 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <Card
                className={cn(
                  "h-full hover:border-orange-500/50 transition-all duration-300",
                  plan.popular
                    ? "bg-gradient-to-b from-orange-500/20 to-zinc-800/10 border border-orange-500/20"
                    : "bg-zinc-900 border-gray-800"
                )}
              >
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400 mb-6">
                    {plan.description}
                  </CardDescription>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-5">
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li className="flex items-center gap-3" key={index}>
                        <CheckCircle className="size-5 text-orange-500 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    size={"lg"}
                    className={cn(
                      "w-full transition-all duration-300",
                      plan.popular
                        ? "bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-500 hover:to-orange-700 text-white"
                        : "bg-zinc-800 hover:bg-zinc-800 text-white border-gray-700"
                    )}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
