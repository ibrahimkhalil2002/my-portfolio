/* eslint-disable no-unused-vars */





















// import React from "react";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const projects = [
//   {
//     id: 1,
//     name: "Portfolio Website",
//     image: "/images/portfolio.png",
//     description: "A modern, responsive personal portfolio built with React and Tailwind CSS.",
//     github: "https://github.com/yourusername/portfolio",
//     live: "https://yourportfolio.vercel.app",
//   },
//   {
//     id: 2,
//     name: "E-commerce Store",
//     image: "/images/ecommerce.png",
//     description: "An online store with cart, login, and admin panel functionality.",
//     github: "https://github.com/yourusername/ecommerce",
//     live: "https://ecommerce-demo.vercel.app",
//   },
//   {
//     id: 3,
//     name: "Weather App",
//     image: "/images/weather.png",
//     description: "A weather forecast app using API integration.",
//     github: "https://github.com/yourusername/weather-app",
//     live: "https://weatherapp-demo.vercel.app",
//   },
// ];

// const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="py-20 px-6 md:px-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
//     >
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-bold mb-3 bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-200 px-6 py-3 rounded-full inline-block transition transform hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-700">
//           Projects
//         </h2>
//         <p className="text-gray-600 dark:text-gray-400 text-lg">
//           A showcase of some of my best works.
//         </p>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
//         {projects.map((project) => (
//           <div
//             key={project.id}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
//           >
//             <img
//               src={project.image}
//               alt={project.name}
//               className="w-full h-48 object-cover rounded-t-xl"
//               onError={(e) =>
//                 (e.target.src =
//                   "https://via.placeholder.com/400x200?text=No+Image")
//               }
//             />
//             <div className="p-6 flex flex-col justify-between h-64">
//               <h3 className="text-2xl font-semibold mb-2 text-gray-800 dark:text-gray-100">
//                 {project.name}
//               </h3>
//               <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
//                 {project.description}
//               </p>

//               <div className="flex justify-between items-center">
//                 {/* View More Button */}
//                 <Link
//                   to={`/project/${project.id}`}
//                   className="text-blue-500 hover:underline font-medium"
//                 >
//                   View More →
//                 </Link>

//                 {/* GitHub & Live */}
//                 <div className="flex gap-3 text-gray-700 dark:text-gray-300 text-lg">
//                   <a
//                     href={project.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-blue-500 transition"
//                   >
//                     <FaGithub />
//                   </a>
//                   <a
//                     href={project.live}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-blue-500 transition"
//                   >
//                     <FaExternalLinkAlt />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;



//updet



import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


// Example project data
const projects = [
  // {
  //   id: 1,
  //   name: "Portfolio Website",
  //   image:"https://lh3.googleusercontent.com/gps-cs-s/AG0ilSz3k-ArLNlmSsBqLRGptNgjEwGvZ6zworXCx2jUfD4Hp0kcFJDdmBshH1D7PjAb7o33OrMhf1E0TYXRrTTIUXjJ2aXvXRlrbGqfzWgoufIlgpmMXKxfRISM23d25DW5Ax-UMV4c2w=s1360-w1360-h1020-rw",// image path
  //   description: " Madrsa website",
  // },

{
    id: 1,
    name: "DiluRoad Madrasa (Dhaka)",
    image:
      "/mad.png",
    description: "Madrasa website",
  },


  {
    id: 2,
    name: "E-commerce App",
    image: "/ec.png",
    description: "Online shopping platform",
  },
  {
    id: 3,
    name: "Online Libreri Platform",
    image: "/img.png",
    description: "A online Libreri website",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-16 bg-gray-100 dark:bg-gray-900 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      <div className="flex flex-col items-center">
        <h2
          className="text-4xl font-extrabold mb-10 text-blue-600 dark:text-blue-300 
                     bg-blue-100 dark:bg-blue-800 px-6 py-3 rounded-full inline-block
                     transition transform hover:scale-105 hover:bg-blue-200 dark:hover:bg-blue-700"
        >
          projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-100 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
                {project.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>
              <Link
                to={`/project/${project.id}`}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                View More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
