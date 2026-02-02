/* eslint-disable no-unused-vars */

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";

// Example project data
const projects = [
  {
    id: 1,
    name: "Mardasa Website",
    image: "/pofile.jng",
    video:
      "https://www.youtube.com/embed/BImEwLjQ9WY?autoplay=1&mute=1&loop=1&playlist=BImEwLjQ9WY&controls=0&showinfo=0&modestbranding=1 ",
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    description:
      "My personal portfolio website to showcase skills and projects.",
    liveLink: "https://madrasa-two.vercel.app/",
    githubLink: "https://github.com/ibrahimkhalil2002/madrasa",
    challenges: "Making it fully responsive and Dark/Light mode toggle.",
    improvements: "Add contact form integration with backend.",
  },
  {
    id: 2,
    name: "E-commerce App",
    image: "/ec.png",
    techStack: ["React", "Node.js", "Express.js", "MongoDB"],
    description:
      "Online shopping platform with cart, product filter, and user auth.",
    liveLink: "https://dev-musmuq.pantheonsite.io/",
    githubLink: "https://github.com/yourusername/ecommerce",
    challenges: "Payment integration and state management.",
    improvements: "Add admin panel for product management.",
  },
  {
    id: 3,
    name: "Libreri webside",
    image: "/img.png",
    techStack: ["react", "Tailwind CSS", "javascipt"],
    description:
      "A online website with CMS integration and SEO optimized pages.",
    liveLink: "https://dev-shoping11.pantheonsite.io//",
    githubLink: "https://github.com/ibrahimkhalil2002/library",
    challenges: "code integration and responsive design.",
    improvements: "Add commenting and rating system.",
  },
];

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return <p className="text-center mt-20">Project not found!</p>;
  }

  return (
    <motion.section
      className="py-20 px-6 md:px-16 bg-gray-100 dark:bg-gray-900 min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center gap-2"
      >
        <FaArrowLeft /> Back
      </button>

      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
        {/* 🔹 যদি ভিডিও থাকে তাহলে ভিডিও দেখাবে, না থাকলে ছবি দেখাবে */}
        {project.video ? (
          <div className="w-full h-64 md:h-96 overflow-hidden">
            <iframe
              className="w-full h-full object-cover"
              src={project.video}
              title={project.name}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-64 object-cover"
          />
        )}

        <div className="p-6">
          <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-200">
            {project.name}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {project.description}
          </p>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Technology Stack:
            </h3>
            <ul className="flex flex-wrap gap-2 mt-2">
              {project.techStack.map((tech, index) => (
                <li
                  key={index}
                  className="bg-blue-100 dark:bg-blue-700 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Challenges:
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {project.challenges}
            </p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Potential Improvements:
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {project.improvements}
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            {/* Live Project Button */}
            <a
              href={project.liveLink}
              target="_blank"
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2 transition"
            >
              <FaExternalLinkAlt className="text-lg" /> Live Project
            </a>

            {/* GitHub Repo Button */}
            <a
              href={project.githubLink}
              target="_blank"
              className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 flex items-center gap-2 transition"
            >
              <FaGithub className="text-lg" /> GitHub Repo
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectDetails;
