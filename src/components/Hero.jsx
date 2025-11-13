import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col justify-center items-center text-center py-32 px-6"
    >
      <motion.h1
        className="text-4xl md:text-6xl font-bold text-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Hi, I’m <span className="text-primary">Rutul Tejani</span>
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-gray-400 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Senior Full Stack Developer specializing in building scalable SPAs, Azure Cloud apps, 
        and AI-powered integrations with React, Node.js, and Python.
      </motion.p>
      <div className="mt-8 space-x-4">
        <a
          href="mailto:Rutul.cnd@gmail.com"
          className="px-6 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition"
        >
          Contact Me
        </a>
        <a
          href="https://www.linkedin.com/in/rutul-tejani-7bb644188"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Hero;
