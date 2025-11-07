


// import React from "react";
// import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-12 px-6 md:px-16 transition-colors duration-500">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
//         {/* Logo / Name */}
//         <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
//           MyPortfolio
//         </div>

//         {/* Quick Links */}
//         <div className="flex gap-6">
//           <a href="#about" className="hover:text-blue-500 transition">
//             About
//           </a>
//           <a href="#skills" className="hover:text-blue-500 transition">
//             Skills
//           </a>
//           <a href="#projects" className="hover:text-blue-500 transition">
//             Projects
//           </a>
//           <a href="#contact" className="hover:text-blue-500 transition">
//             Contact
//           </a>
//         </div>

//         {/* Social Links */}
//         <div className="flex gap-5 text-xl">
//           <a
//             href="https://github.com/yourusername"
//             target="_blank"
//             className="hover:text-gray-600 dark:hover:text-gray-300 transition"
//           >
//             <FaGithub />
//           </a>
//           <a
//             href="https://linkedin.com/in/yourusername"
//             target="_blank"
//             className="hover:text-blue-600 transition"
//           >
//             <FaLinkedin />
//           </a>
//           <a
//             href="https://twitter.com/yourusername"
//             target="_blank"
//             className="hover:text-blue-400 transition"
//           >
//             <FaTwitter />
//           </a>
//           <a
//             href="https://facebook.com/yourusername"
//             target="_blank"
//             className="hover:text-blue-700 transition"
//           >
//             <FaFacebook />
//           </a>
//         </div>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="mt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
//         &copy; {currentYear} MyPortfolio. All rights reserved.
//       </div>

        
      
//     </footer>
//   );
// };

// export default Footer;















import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import ScrollToTopButton from "./ScrollToTopButton"; // Import your reusable button

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-12 px-6 md:px-16 transition-colors duration-500 ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo / Name */}
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          MyPortfolio
        </div>

        {/* Quick Links */}
        <div className="flex gap-6">
          <a href="#about" className="hover:text-blue-500 transition">
            About
          </a>
          <a href="#skills" className="hover:text-blue-500 transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-blue-500 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-500 transition">
            Contact
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 text-xl">
          <a
            href="https://github.com/ibrahimkhalil2002"
            target="_blank"
            className="hover:text-gray-600 dark:hover:text-gray-300 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="hover:text-blue-600 transition"
          >
            <FaLinkedin />
          {/* </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            className="hover:text-blue-400 transition"
          > */}
            {/* <FaTwitter /> */}
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61578762492967"
            target="_blank"
            className="hover:text-blue-700 transition"
          >
            <FaFacebook />
          </a>
        </div>
      </div>

      {/* Scroll To Top Button */}
      <div className="flex justify-center mt-8">
        <ScrollToTopButton />
      </div>

      {/* Bottom Copyright */}
      <div className="mt-4 text-center text-gray-600 dark:text-gray-400 text-sm">
        &copy; {currentYear} MyPortfolio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
