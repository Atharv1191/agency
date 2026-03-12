import React from "react";
import { motion } from "motion/react";

const About = () => {
  return (
    <div
      id="about"
      className="flex flex-col items-center gap-6 px-4 sm:px-12 lg:px-24 xl:px-40 py-24 text-center text-gray-700 dark:text-white"
    >

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-semibold"
      >
        About the Institute of Digital Risk
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-3xl text-gray-500 dark:text-white/75 text-sm sm:text-lg"
      >
        The Institute of Digital Risk (IDR) is an industry-led training and
        deployment institute focused on preparing professionals for digital,
        cyber and technology risk roles in regulated and high-consequence
        environments.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl text-gray-500 dark:text-white/75 text-sm sm:text-lg"
      >
        Working in collaboration with academic partners and industry leaders,
        IDR bridges academic insight with real-world implementation through
        practical training, research and applied digital risk projects.
      </motion.p>

    </div>
  );
};

export default About;