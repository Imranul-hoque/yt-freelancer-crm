"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Video } from "lucide-react";
import MessageSvg from "./message-svg";

const MessageSection = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Stay
              <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                Connected
              </span>
            </h2>
            <p>
              Integrated communication tools that keep you and your clients on
              the same page, with automated follow-ups and smart notifications.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Smart Messaging
                  </h3>
                  <p className="text-gray-400">
                    AI-powered message template and auto-response
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <Video className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Video Calls
                  </h3>
                  <p className="text-gray-400">
                    Built-in video conferencing with screen sharing
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Email Integration
                  </h3>
                  <p className="text-gray-400">
                    Sync with your existing email for seamless communication
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          <MessageSvg />
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
