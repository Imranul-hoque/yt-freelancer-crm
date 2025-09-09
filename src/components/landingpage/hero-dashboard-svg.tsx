import React from "react";
import { motion } from "framer-motion";

export const HeroDashboard = () => {
  return (
    <svg
      viewBox="0 0 1200 800"
      width={1400}
      className="w-full h-auto mx-auto drop-shadow-2xl"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dashboard Background */}
      <rect
        width="1200"
        height="800"
        rx="24"
        fill="#111827"
        stroke="#374151"
        strokeWidth="2"
      />

      {/* Header Bar */}
      <rect x="0" y="0" width="1200" height="80" rx="24" fill="#1F2937" />
      <circle cx="32" cy="40" r="8" fill="#EF4444" />
      <circle cx="56" cy="40" r="8" fill="#F59E0B" />
      <circle cx="80" cy="40" r="8" fill="#10B981" />

      {/* Logo/Title */}
      <g transform="translate(120, 25)">
        <svg
          width="35"
          height="23"
          viewBox="0 0 59 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.7204 0.398132C17.2432 0.398132 21.7204 4.87529 21.7204 10.3981V27.8981C21.7204 28.3584 22.0935 28.7315 22.5537 28.7315C23.0139 28.7315 23.387 28.3584 23.387 27.8981V10.3981C23.387 4.87528 27.8642 0.398132 33.387 0.398132H46.7204C53.1637 0.398132 58.387 5.62148 58.387 12.0648V16.2445C58.387 19.0514 57.3754 21.7649 55.5371 23.8861L44.1146 37.0648H30.8822L47.9801 17.3366L48.0729 17.2194C48.2767 16.9367 48.387 16.5955 48.387 16.2445V12.0648C48.387 11.1443 47.6409 10.3981 46.7204 10.3981H35.0537V9.5648C35.0537 9.10456 34.6806 8.73147 34.2204 8.73147C33.7601 8.73147 33.387 9.10456 33.387 9.5648V27.0648C33.387 32.5876 28.9099 37.0648 23.387 37.0648H21.7204C16.1975 37.0648 11.7204 32.5876 11.7204 27.0648V9.5648C11.7204 9.10456 11.3473 8.73147 10.887 8.73147C10.4268 8.73147 10.0537 9.10456 10.0537 9.5648V37.0648H0.0537109V10.3981C0.0537109 4.87528 4.53086 0.398132 10.0537 0.398132H11.7204Z"
            fill="#ea580c"
          ></path>
        </svg>
      </g>

      {/* Navigation */}
      <text x="400" y="50" fill="#9CA3AF" fontSize="16">
        Dashboard
      </text>
      <text x="500" y="50" fill="#9CA3AF" fontSize="16">
        Projects
      </text>
      <text x="580" y="50" fill="#9CA3AF" fontSize="16">
        Clients
      </text>
      <text x="650" y="50" fill="#9CA3AF" fontSize="16">
        Invoices
      </text>

      {/* Profile */}
      <circle cx="1120" cy="40" r="20" fill="#F97316" />
      <text x="1115" y="46" fill="white" fontSize="14" fontWeight="bold">
        JD
      </text>

      {/* Main Content Area */}
      <rect x="24" y="100" width="1152" height="676" rx="16" fill="#0F172A" />

      {/* Stats Cards */}
      <motion.rect
        x="48"
        y="130"
        width="270"
        height="120"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      />
      <text x="68" y="155" fill="#94A3B8" fontSize="14">
        Total Revenue
      </text>
      <text x="68" y="185" fill="#F97316" fontSize="32" fontWeight="bold">
        $24,580
      </text>
      <text x="68" y="210" fill="#10B981" fontSize="12">
        +12% from last month
      </text>

      <motion.rect
        x="342"
        y="130"
        width="270"
        height="120"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      />
      <text x="362" y="155" fill="#94A3B8" fontSize="14">
        Active Projects
      </text>
      <text x="362" y="185" fill="#3B82F6" fontSize="32" fontWeight="bold">
        18
      </text>
      <text x="362" y="210" fill="#10B981" fontSize="12">
        3 new this week
      </text>

      <motion.rect
        x="636"
        y="130"
        width="270"
        height="120"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      />
      <text x="656" y="155" fill="#94A3B8" fontSize="14">
        Pending Invoices
      </text>
      <text x="656" y="185" fill="#EAB308" fontSize="32" fontWeight="bold">
        $8,240
      </text>
      <text x="656" y="210" fill="#F59E0B" fontSize="12">
        5 invoices pending
      </text>

      <motion.rect
        x="930"
        y="130"
        width="270"
        height="120"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
      />
      <text x="950" y="155" fill="#94A3B8" fontSize="14">
        Client Satisfaction
      </text>
      <text x="950" y="185" fill="#10B981" fontSize="32" fontWeight="bold">
        98%
      </text>
      <text x="950" y="210" fill="#10B981" fontSize="12">
        Based on 47 reviews
      </text>

      {/* Recent Projects Section */}
      <rect
        x="48"
        y="280"
        width="750"
        height="460"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
      />
      <text x="68" y="310" fill="#F9FAFB" fontSize="18" fontWeight="bold">
        Recent Projects
      </text>

      {/* Project List Items */}
      <motion.g
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <rect x="68" y="330" width="710" height="60" rx="8" fill="#0F172A" />
        <circle cx="98" cy="360" r="16" fill="#3B82F6" />
        <text x="93" y="366" fill="white" fontSize="12" fontWeight="bold">
          WR
        </text>
        <text
          x="130"
          y="350"
          fill="#F9FAFB"
          fontSize="16"
          fontWeight="semibold"
        >
          Website Redesign
        </text>
        <text x="130" y="370" fill="#94A3B8" fontSize="14">
          Acme Corp • Due in 3 days
        </text>
        <text x="700" y="355" fill="#F97316" fontSize="16" fontWeight="bold">
          $4,500
        </text>
        <text x="700" y="375" fill="#10B981" fontSize="12">
          75% Complete
        </text>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.5 }}
      >
        <rect x="68" y="410" width="710" height="60" rx="8" fill="#0F172A" />
        <circle cx="98" cy="440" r="16" fill="#8B5CF6" />
        <text x="93" y="446" fill="white" fontSize="12" fontWeight="bold">
          MA
        </text>
        <text
          x="130"
          y="430"
          fill="#F9FAFB"
          fontSize="16"
          fontWeight="semibold"
        >
          Mobile App UI
        </text>
        <text x="130" y="450" fill="#94A3B8" fontSize="14">
          TechStart • In Progress
        </text>
        <text x="700" y="435" fill="#F97316" fontSize="16" fontWeight="bold">
          $6,200
        </text>
        <text x="700" y="455" fill="#EAB308" fontSize="12">
          45% Complete
        </text>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.4, duration: 0.5 }}
      >
        <rect x="68" y="490" width="710" height="60" rx="8" fill="#0F172A" />
        <circle cx="98" cy="520" r="16" fill="#10B981" />
        <text x="93" y="526" fill="white" fontSize="12" fontWeight="bold">
          EB
        </text>
        <text
          x="130"
          y="510"
          fill="#F9FAFB"
          fontSize="16"
          fontWeight="semibold"
        >
          E-commerce Build
        </text>
        <text x="130" y="530" fill="#94A3B8" fontSize="14">
          Fashion Co • Review Phase
        </text>
        <text x="700" y="515" fill="#F97316" fontSize="16" fontWeight="bold">
          $8,900
        </text>
        <text x="700" y="535" fill="#10B981" fontSize="12">
          90% Complete
        </text>
      </motion.g>

      {/* Activity Feed */}
      <rect
        x="822"
        y="280"
        width="378"
        height="460"
        rx="12"
        fill="#1E293B"
        stroke="#334155"
        strokeWidth="1"
      />
      <text x="842" y="310" fill="#F9FAFB" fontSize="18" fontWeight="bold">
        Recent Activity
      </text>

      {/* Activity Items */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 0.5 }}
      >
        <circle cx="852" cy="345" r="6" fill="#10B981" />
        <text x="870" y="340" fill="#F9FAFB" fontSize="14">
          Payment received
        </text>
        <text x="870" y="355" fill="#94A3B8" fontSize="12">
          $2,500 from Acme Corp
        </text>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.5 }}
      >
        <circle cx="852" cy="385" r="6" fill="#3B82F6" />
        <text x="870" y="380" fill="#F9FAFB" fontSize="14">
          New project started
        </text>
        <text x="870" y="395" fill="#94A3B8" fontSize="12">
          Logo design for StartupXYZ
        </text>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.5 }}
      >
        <circle cx="852" cy="425" r="6" fill="#F97316" />
        <text x="870" y="420" fill="#F9FAFB" fontSize="14">
          Invoice sent
        </text>
        <text x="870" y="435" fill="#94A3B8" fontSize="12">
          $4,200 to TechStart Inc
        </text>
      </motion.g>

      {/* Progress Bars */}
      <motion.rect
        x="68"
        y="600"
        width="710"
        height="4"
        rx="2"
        fill="#374151"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
      />
      <motion.rect
        x="68"
        y="600"
        width="532"
        rx="2"
        fill="#F97316"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
      />
      <text x="68" y="630" fill="#94A3B8" fontSize="12">
        Monthly Goal: $30,000 (75% complete)
      </text>
    </svg>
  );
};


