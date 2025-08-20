import { assets, workData } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Project = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="projects"
      className="w-full px-[12%] py-10 pb-5 scroll-mt-20 text-white "
      style={{background:"#11001F"}}
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mb-2 text-5xl font-Ovo "
      >
        My Projects
      </motion.h4>
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center max-w-2xl mx-auto mt-5 font-Ovo my-4"
      >
        {/* {" "} */}
        Welcome to my web development portfolio! Explore a collection of
        projects showcasing my expertise in front-end development
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="grid grid-cols-auto gap-5 w-[25%] my-2  mt-0 mx-auto  items-center  "
      >
        {workData.map((project, index) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            key={index}
            className="aspect-square bg-cover bg-center bg-no-repeat rounded-lg relative cursor-pointer group object-cover my-4  "
            style={{ backgroundImage: `url(${project.bgImage})` }}
          >
            <div className="bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-1 px-2 flex items-center justify-between duration-500 group-hover:bottom-7 border-2 border-purple-400 ">
              <div>
                <h2 className="font-semibold text-black">{project.title}</h2>
                <p className="text-5m text-gray-800">{project.description}</p>
              </div>
              <div className="border rounded-full border-black w-7 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition">
                <Image src={assets.send_icon} alt="send-icon" className="w-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
       initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      className="flex-1 max-w-xl mx-auto  border-[0.5px] border-gray-400 rounded-xl cursor-pointer  hover:-translate-y-1 duration-500 hover:shadow-[4px_4px_0_#fff] mt-0">
        <motion.p
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.11 }}
        className="text-center mx-auto mt-2 font-Ovo">AI Career Coach is a website that helps students and job seekers choose the right career.It gives smart career suggestions based on the user’s skills, education, and interests.</motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Project;
