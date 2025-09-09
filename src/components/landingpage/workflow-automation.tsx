"use client";

import { motion } from "framer-motion";
import WorkflowBuilder from "./workflow-builder";

const WorkflowAutomation = () => {
  return (
    <section className="hidden lg:block py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Workflow
            <span className="bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              Automation
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Visual workflow builder that connects all your business processes
            seamlessly
          </p>
        </motion.div>

        <motion.div
        className="relative bg-zinc-900 rounded-3xl p-8 border border-gray-900"
        initial={{ opacity : 0, scale : 0.95 }}
        whileInView={{ opacity : 1, scale : 1 }}
        viewport={{ once : true }}
        transition={{ duration : 0.8 }}
        >
            <WorkflowBuilder />
        </motion.div>
      </div>
    </section>
  );
};

export default WorkflowAutomation;
