"use client";

import {
  BarChart3,
  Calendar,
  CheckCircle,
  CreditCard,
  DollarSign,
  Mail,
  Settings,
  Target,
  TrendingUp,
  Users,
  Star,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HowItWorks = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 1024);
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isMobile) {
    return (
      <div className="flex flex-col space-y-4">
        {/* step 1 */}
        <div className="bg-zinc-950 transition-colors duration-300 custom-shadow border border-gray-800 rounded-xl p-8 max-w-lg ml-auto">
          <h3 className="text-2xl font-bold text-white mb-4">
            Connect your tools
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-4">
            Integrate with your existing workflow. connect email, calender,
            payment processors, and project management tools in minutes
          </p>
          <div className="flex justify-end gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <Mail className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Calendar className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <CreditCard className="size-4 text-white" />
            </div>
          </div>
        </div>
        {/* Step 2 */}

        <div className="bg-zinc-950 transition-colors duration-300 custom-shadow border border-gray-800 rounded-xl p-8 max-w-lg ml-auto">
          <h3 className="text-2xl font-bold text-white mb-4">
            Setup Automation
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-4">
            Create smart workflows that handle client onboarding, project,
            updates, invoicing, and follow-up automatically
          </p>
          <div className="flex justify-end gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <Zap className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Settings className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
              <Target className="size-4 text-white" />
            </div>
          </div>
        </div>

        {/* Step 3 */}

        <div className="bg-zinc-950 transition-colors duration-300 custom-shadow border border-gray-800 rounded-xl p-8 max-w-lg ml-auto">
          <h3 className="text-2xl font-bold text-white mb-4">Manage Project</h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-4">
            Track progress, manage deadline, and collaborate with clients
            through a unified dashboard that keeps everyone aligned
          </p>
          <div className="flex justify-end gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <BarChart3 className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <Users className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="size-4 text-white" />
            </div>
          </div>
        </div>

        {/* Step 4 */}

        <div className="custom-shadow bg-zinc-950 transition-colors duration-300 hover:custom-shadow border border-gray-800 rounded-xl p-8 max-w-lg ml-auto">
          <h3 className="text-2xl font-bold text-white mb-4">
            Get paid faster
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-4">
            Automated invoicing, payment reminders, and multiple payment options
            ensure you get paid on time, every time
          </p>
          <div className="flex justify-end gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <CreditCard className="size-4 text-white" />
            </div>
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="size-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      id="how-it-works"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900/30"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-semibold mb-6">
            How it{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-4-3xl mx-auto">
            Simple steps to transform your freelance business into an automated
            revenue machine
          </p>
        </motion.div>

        {/* Vertical Timeline */}

        <div className="relative">
          {/* Time line */}
          <div className="absolute left-1/2 transform -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-r from-orange-500 via-transparent to-orange-700 " />

          <div className="space-y-16">
            {/* Step 1 */}
            <motion.div
              className="relative flex items-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex-1 pr-8 text-right">
                <div className="bg-zinc-950 transition-colors duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.8)] shadow-[0_0_15px_rgba(249,115,22,0.8)] border border-gray-800 rounded-2xl p-8 max-w-lg ml-auto">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Connect Your Tools
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-4">
                    Integrate with your existing workflow. Connect email,
                    calendar, payment processors, and project management tools
                    in minutes.
                  </p>
                  <div className="flex justify-end gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 w-16 h-16 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-[#09090b]">
                1
              </div>
              <div className="flex-1 pl-8"></div>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className="relative flex items-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex-1 pr-8"></div>
              <div className="relative z-10 w-16 h-16 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-[#09090b]">
                2
              </div>
              <div className="flex-1 pl-8">
                <div className="bg-zinc-950 transition-colors duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.8)] shadow-[0_0_15px_rgba(249,115,22,0.8)] border border-gray-800 rounded-2xl p-8 max-w-lg">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Set Up Automation
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-4">
                    Create smart workflows that handle client onboarding,
                    project updates, invoicing, and follow-ups automatically.
                  </p>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-[#f97316] rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <Settings className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className="relative flex items-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex-1 pr-8 text-right">
                <div className="bg-zinc-950 transition-colors duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.8)] shadow-[0_0_15px_rgba(249,115,22,0.8)] border border-gray-800 rounded-2xl p-8 max-w-lg ml-auto">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Manage Projects
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-4">
                    Track progress, manage deadlines, and collaborate with
                    clients through a unified dashboard that keeps everyone
                    aligned.
                  </p>
                  <div className="flex justify-end gap-2">
                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 w-16 h-16 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-[#09090b]">
                3
              </div>
              <div className="flex-1 pl-8"></div>
            </motion.div>

            {/* Step 4 */}
            <motion.div
              className="relative flex items-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex-1 pr-8"></div>
              <div className="relative z-10 w-16 h-16 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-[#09090b]">
                4
              </div>
              <div className="flex-1 pl-8">
                <div className="bg-zinc-950 transition-colors duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.8)] shadow-[0_0_15px_rgba(249,115,22,0.8)] border border-gray-800 rounded-2xl p-8 max-w-lg">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Get Paid Faster
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-4">
                    Automated invoicing, payment reminders, and multiple payment
                    options ensure you get paid on time, every time.
                  </p>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Final Step */}
            <motion.div
              className="relative flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="relative z-10 w-20 h-20 bg-gradient-to-r from-[#f97316] to-[#fb923c] rounded-full flex items-center justify-center text-white border-4 border-[#09090b]">
                <Star className="w-8 h-8" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
