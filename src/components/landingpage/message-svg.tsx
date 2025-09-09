"use client"

import { motion } from "framer-motion";

import React from "react";

const MessageSvg = () => {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative">
        <div className="w-full h-auto rounded-2xl shadow-2xl border border-gray-800 bg-gray-900/50 p-8">
          <svg
            viewBox="0 0 600 400"
            className="w-full h-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background */}
            <rect width="600" height="400" fill="#0f0f0f" rx="16" />

            {/* Header Bar */}
            <rect x="0" y="0" width="600" height="60" fill="#1a1a1a" rx="16" />
            <circle cx="30" cy="30" r="8" fill="#ef4444" />
            <circle cx="50" cy="30" r="8" fill="#eab308" />
            <circle cx="70" cy="30" r="8" fill="#22c55e" />
            <text
              x="300"
              y="35"
              textAnchor="middle"
              fill="#f97316"
              fontSize="16"
              fontWeight="bold"
            >
              Client Communication Hub
            </text>

            {/* Video Call Window */}
            <rect
              x="20"
              y="80"
              width="280"
              height="180"
              fill="#1f1f1f"
              rx="12"
              stroke="#374151"
              strokeWidth="1"
            />
            <rect
              x="30"
              y="90"
              width="260"
              height="140"
              fill="#111827"
              rx="8"
            />

            {/* Video participant */}
            <circle cx="160" cy="160" r="30" fill="#f97316" opacity="0.2" />
            <circle cx="160" cy="160" r="20" fill="#f97316" />
            <text
              x="160"
              y="165"
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              Imran
            </text>

            {/* Video controls */}
            <rect
              x="120"
              y="240"
              width="80"
              height="30"
              fill="#374151"
              rx="15"
            />
            <circle cx="140" cy="255" r="6" fill="#22c55e" />
            <circle cx="160" cy="255" r="6" fill="#ef4444" />
            <circle cx="180" cy="255" r="6" fill="#6b7280" />

            {/* Chat Panel */}
            <rect
              x="320"
              y="80"
              width="260"
              height="280"
              fill="#1f1f1f"
              rx="12"
              stroke="#374151"
              strokeWidth="1"
            />

            {/* Chat Header */}
            <rect
              x="320"
              y="80"
              width="260"
              height="40"
              fill="#f97316"
              rx="12"
            />
            <text
              x="450"
              y="105"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="bold"
            >
              Live Chat
            </text>

            {/* Chat Messages */}
            <g>
              {/* Client message */}
              <rect
                x="340"
                y="140"
                width="180"
                height="30"
                fill="#374151"
                rx="15"
              />
              <text x="350" y="158" fill="#e5e7eb" fontSize="12">
                Can we review the mockups?
              </text>

              {/* Your message */}
              <rect
                x="400"
                y="180"
                width="160"
                height="30"
                fill="#f97316"
                rx="15"
              />
              <text x="410" y="198" fill="white" fontSize="12">
                Sharing now
              </text>

              {/* Client message */}
              <rect
                x="340"
                y="220"
                width="200"
                height="30"
                fill="#374151"
                rx="15"
              />
              <text x="350" y="238" fill="#e5e7eb" fontSize="12">
                Perfect! Love the new design
              </text>

              {/* Typing indicator */}
              <rect
                x="340"
                y="260"
                width="100"
                height="25"
                fill="#374151"
                rx="12"
                opacity="0.7"
              />
              <text x="350" y="275" fill="#9ca3af" fontSize="10">
                Client is typing...
              </text>
            </g>

            {/* Message Input */}
            <rect
              x="330"
              y="320"
              width="240"
              height="30"
              fill="#374151"
              rx="15"
              stroke="#f97316"
              strokeWidth="1"
            />
            <text x="340" y="338" fill="#9ca3af" fontSize="12">
              Type your message...
            </text>
            <circle cx="555" cy="335" r="10" fill="#f97316" />
            <path d="M550 335 L555 330 L560 335 L555 340 Z" fill="white" />

            {/* Notification Badges */}
            <circle cx="570" cy="100" r="8" fill="#ef4444" />
            <text
              x="570"
              y="104"
              textAnchor="middle"
              fill="white"
              fontSize="10"
              fontWeight="bold"
            >
              3
            </text>

            {/* Status Indicators */}
            <circle cx="40" cy="350" r="6" fill="#22c55e" />
            <text x="55" y="355" fill="#22c55e" fontSize="12">
              Online
            </text>

            <circle cx="140" cy="350" r="6" fill="#f97316" />
            <text x="155" y="355" fill="#f97316" fontSize="12">
              In Meeting
            </text>

            {/* Animated Elements */}
            <motion.circle
              cx="570"
              cy="100"
              r="12"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              opacity="0.5"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageSvg;
