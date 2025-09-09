"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/constants";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const Testimonial = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Loved by
            <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              Freelancers
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Join thousands of freelancers who&apos;ve transformed their business
            with our CRM
          </p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="bg-zinc-950 border-gray-800 p-8 border">
            <CardContent className="text-center">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-orange-500 fill-current"
                    />
                  )
                )}
              </div>

              <motion.blockquote
                key={currentTestimonial}
                className="text-2xl text-white mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                &quot;{testimonials[currentTestimonial].content}&quot;
              </motion.blockquote>
              <motion.div
                key={`author-${currentTestimonial}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <p className="text-lg font-semibold text-white">
                  {testimonials[currentTestimonial].name}
                </p>
                <p className="text-gray-400">
                  {testimonials[currentTestimonial].role}
                </p>
              </motion.div>
            </CardContent>
          </Card>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                className={cn(
                  "w-3 h-3 rounded-full transition-colors",
                  index === currentTestimonial ? "bg-orange-500" : "bg-zinc-600"
                )}
                key={index}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;
