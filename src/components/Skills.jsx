import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaBootstrap, FaGitAlt, FaGithub, FaFigma, FaCode } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiExpress, SiMongodb, SiPostman } from "react-icons/si";

const skills = {
  "Frontend": [
    { name: "HTML", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-gray-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> }
  ],
  "Backend": [
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-700" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> }
  ],
  "Tools": [
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "GitHub", icon: <FaGithub className="text-gray-800" /> },
    { name: "VS Code", icon: <FaCode className="text-blue-600" /> }, // safe generic icon
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "Figma", icon: <FaFigma className="text-pink-600" /> }
  ]
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      {/* Headline */}
      <h2
        className="
          text-4xl font-bold mb-10 
          bg-blue-100 dark:bg-blue-800 
          text-blue-600 dark:text-blue-200 
          px-6 py-3 rounded-full 
          inline-block 
          transition transform hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-700
        "
      >
        Skills
      </h2>

      {/* Skills Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-6xl">
        {Object.keys(skills).map((category) => (
          <div
            key={category}
            className="bg-gray-200 dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition transform hover:scale-105 duration-500"
          >
            {/* Category heading */}
            <h3 className="text-xl font-semibold mb-6 text-center">{category}</h3>

            {/* Skill icons */}
            <div className="flex flex-wrap justify-center gap-4">
              {skills[category].map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition transform hover:scale-110 duration-500"
                >
                  <div className="text-4xl mb-2">{skill.icon}</div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
