import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Experiance = () => {
  return (
    <motion.div
    initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}

      className=" text-center mx-auto h-screen flex flex-col items-center justify-center gap-4  text-white "
       style={{background:"#11001F"}}
      id="experiance"
    >
      <motion.h1
       initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      className="heading text-5xl py-10 text-white">
        My
        <span className="text-purple-400"> Work Experience</span>
      </motion.h1>

      <div className='max-w-5xl mx-auto hidden lg:flex items-center gap-3 px-40 py-10 border border-gray-500 rounded-full  font-Ovo cursor-pointer  hover:-translate-y-1 duration-500 hover:shadow-[4px_4px_0_#fff]'>
        <div>
          <Image src={assets.SoftwareIntern} alt="" className="w-40 px-2 py-2"/>
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          className="py-2 font-bold text-left text-4xl"> Software Engineer Intern </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          className="w-full text-left mt-2">As a Software Engineer Intern, I collaborated with the development team to build and improve web applications using technologies like HTML, CSS, JavaScript, and React. I contributed to designing responsive UI components, fixing bugs, and optimizing code performance.</motion.p>
        </div>
      </div>

    </motion.div>
  );
};

export default Experiance;
